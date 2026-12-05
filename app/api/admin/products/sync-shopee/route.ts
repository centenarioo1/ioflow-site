// app/api/admin/products/sync-shopee/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';

async function verificarAdmin() {
  const user = await getUsuarioLogado();
  if (!user) {
    return NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 });
  }
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin = user.role === 'ADMIN' || (adminEmail && user.email?.toLowerCase() === adminEmail);
  if (!isAdmin) {
    return NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 });
  }
  return null;
}

// Parser CSV RFC-4180 (suporta quebras de linha dentro de aspas, UTF-8 BOM e separador , ou ;)
function parseCsv(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, '');
  const firstLine = clean.split(/\r?\n/)[0] || '';
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const sep = semiCount > commaCount ? ';' : ',';

  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === sep) {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += ch;
      }
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }

  return rows;
}

function findHeaderRowAndCols(rows: string[][]) {
  const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();

  for (let r = 0; r < Math.min(rows.length, 10); r++) {
    const cols = rows[r].map(norm);
    const prodIdIdx = cols.findIndex((c) => c === 'et_title_product_id' || c === 'id do produto' || c === 'product id');
    const varIdIdx = cols.findIndex((c) => c === 'et_title_variation_id' || c === 'id de variacao' || c === 'id da variacao' || c === 'variation id');
    const stockIdx = cols.findIndex((c) => c === 'et_title_variation_stock' || c === 'ps_stock' || c === 'estoque' || c === 'stock');
    const priceIdx = cols.findIndex((c) => c === 'et_title_variation_price' || c === 'ps_price' || c === 'preco' || c === 'price');

    if (prodIdIdx !== -1 && (stockIdx !== -1 || priceIdx !== -1)) {
      return { headerRowIndex: r, prodIdIdx, varIdIdx, stockIdx, priceIdx };
    }
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const authErro = await verificarAdmin();
    if (authErro) return authErro;

    let csvText = '';
    let atualizarPrecos = false;
    let desativarAusentes = false;

    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;
      if (!file) {
        return NextResponse.json({ error: 'Envie um arquivo .csv exportado da Shopee.' }, { status: 400 });
      }
      csvText = await file.text();
      atualizarPrecos = formData.get('atualizarPrecos') === 'true';
      desativarAusentes = formData.get('desativarAusentes') === 'true';
    } else {
      const body = await req.json().catch(() => null);
      if (!body || typeof body.csvText !== 'string') {
        return NextResponse.json({ error: 'Envie o conteúdo CSV da planilha Shopee.' }, { status: 400 });
      }
      csvText = body.csvText;
      atualizarPrecos = Boolean(body.atualizarPrecos);
      desativarAusentes = Boolean(body.desativarAusentes);
    }

    const rows = parseCsv(csvText);
    const meta = findHeaderRowAndCols(rows);

    if (!meta) {
      return NextResponse.json(
        {
          error:
            'Não foi possível identificar as colunas da Shopee. Use a planilha "Informações de Vendas" (mass_update_sales_info) exportada em CSV.',
        },
        { status: 400 }
      );
    }

    const dbVariants = await prisma.productVariant.findMany({
      select: { id: true, productId: true, stock: true, price: true },
    });
    const variantSet = new Set(dbVariants.map((v) => v.id));

    const dbProducts = await prisma.product.findMany({
      select: { id: true, variants: { select: { id: true } } },
    });
    const productMap = new Map(dbProducts.map((p) => [p.id, p.variants]));

    const produtosPresentesNaShopee = new Set<string>();
    const variantesPresentesNaShopee = new Set<string>();
    const naoEncontrados: string[] = [];

    let variantesAtualizadas = 0;

    await prisma.$transaction(async (tx) => {
      for (let i = meta.headerRowIndex + 1; i < rows.length; i++) {
        const row = rows[i];
        if (!row || row.length === 0) continue;

        const rawProdId = String(row[meta.prodIdIdx] || '').replace(/\.0$/, '').trim();
        if (!rawProdId || !/^\d+$/.test(rawProdId)) continue; // pula linhas informativas/cabeçalho

        const rawVarId =
          meta.varIdIdx !== -1 ? String(row[meta.varIdIdx] || '').replace(/\.0$/, '').trim() : '';

        const rawStock = meta.stockIdx !== -1 ? String(row[meta.stockIdx] || '').replace(',', '.') : '';
        const parsedStock = rawStock !== '' ? Math.max(0, Math.floor(Number(rawStock))) : null;

        const rawPrice = meta.priceIdx !== -1 ? String(row[meta.priceIdx] || '').replace(',', '.') : '';
        const parsedPrice = rawPrice !== '' ? Number(rawPrice) : null;

        let targetVariantId: string | null = null;

        if (rawVarId && variantSet.has(rawVarId)) {
          targetVariantId = rawVarId;
        } else if (productMap.has(rawProdId)) {
          const vars = productMap.get(rawProdId) || [];
          if (vars.length === 1) {
            targetVariantId = vars[0].id;
          }
        }

        if (!targetVariantId) {
          naoEncontrados.push(rawVarId ? `${rawProdId} (var ${rawVarId})` : rawProdId);
          continue;
        }

        produtosPresentesNaShopee.add(rawProdId);
        variantesPresentesNaShopee.add(targetVariantId);

        const updateData: { stock?: number; price?: number; ativo: boolean } = {
          ativo: parsedStock !== null ? parsedStock > 0 : true,
        };

        if (parsedStock !== null && Number.isFinite(parsedStock)) {
          updateData.stock = parsedStock;
        }
        if (atualizarPrecos && parsedPrice !== null && Number.isFinite(parsedPrice) && parsedPrice > 0) {
          updateData.price = Number(parsedPrice.toFixed(2));
        }

        await tx.productVariant.update({
          where: { id: targetVariantId },
          data: updateData,
        });
        variantesAtualizadas++;
      }

      // Garante que produtos encontrados na planilha fiquem ativos no site
      if (produtosPresentesNaShopee.size > 0) {
        await tx.product.updateMany({
          where: { id: { in: Array.from(produtosPresentesNaShopee) } },
          data: { ativo: true },
        });
      }

      // Opcional: pausa no site produtos que não vieram na planilha da Shopee
      if (desativarAusentes && produtosPresentesNaShopee.size > 0) {
        await tx.product.updateMany({
          where: { id: { notIn: Array.from(produtosPresentesNaShopee) } },
          data: { ativo: false },
        });
      }
    });

    const produtosDesativados = desativarAusentes
      ? dbProducts.filter((p) => !produtosPresentesNaShopee.has(p.id)).length
      : 0;

    return NextResponse.json({
      ok: true,
      resumo: {
        variantesAtualizadas,
        produtosAtivos: produtosPresentesNaShopee.size,
        produtosDesativados,
        naoEncontradosCount: naoEncontrados.length,
        naoEncontrados: naoEncontrados.slice(0, 20),
      },
    });
  } catch (error: any) {
    console.error('❌ Erro ao sincronizar planilha Shopee:', error);
    return NextResponse.json(
      { error: 'Erro interno ao processar planilha da Shopee.', detalhe: error?.message },
      { status: 500 }
    );
  }
}
