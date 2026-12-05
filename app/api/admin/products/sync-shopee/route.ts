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

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

type ParsedSheetMeta =
  | {
      kind: 'sales_info' | 'sales_inactive';
      headerRowIndex: number;
      prodIdIdx: number;
      varIdIdx: number;
      stockIdx: number;
      priceIdx: number;
    }
  | {
      kind: 'discount_nominate';
      headerRowIndex: number;
      prodIdIdx: number;
      varIdIdx: number;
      origPriceIdx: number;
      discPriceIdx: number;
    };

function detectSheetMeta(rows: string[][], forceInactive = false): ParsedSheetMeta | null {
  // Verifica a linha de metadados da Shopee (linha 1) para identificar filtro de status/inativos automaticamente
  const metaLine = (rows[1] || []).join(' ');
  const isInactiveBySearchCondition =
    metaLine.includes('"product_status"') || metaLine.includes('product_status');

  for (let r = 0; r < Math.min(rows.length, 10); r++) {
    const cols = rows[r].map(norm);

    const prodIdIdx = cols.findIndex(
      (c) => c === 'et_title_product_id' || c === 'id do produto' || c === 'product id'
    );
    const varIdIdx = cols.findIndex(
      (c) =>
        c === 'et_title_variation_id' ||
        c === 'id de variacao' ||
        c === 'id da variacao' ||
        c === 'variation id'
    );

    if (prodIdIdx === -1) continue;

    // 1. Detecta planilha discount_nominate (Preço original + Preço de desconto)
    const discPriceIdx = cols.findIndex(
      (c) => c === 'preco de desconto' || c.startsWith('preco de desconto') || c === 'discount price'
    );
    const origPriceIdx = cols.findIndex(
      (c) => c.startsWith('preco original') || c === 'original price'
    );

    if (discPriceIdx !== -1) {
      return {
        kind: 'discount_nominate',
        headerRowIndex: r,
        prodIdIdx,
        varIdIdx,
        origPriceIdx,
        discPriceIdx,
      };
    }

    // 2. Detecta planilha mass_update_sales_info (Estoque geral ou Lista de Inativos)
    const stockIdx = cols.findIndex(
      (c) => c === 'et_title_variation_stock' || c === 'ps_stock' || c === 'estoque' || c === 'stock'
    );
    const priceIdx = cols.findIndex(
      (c) => c === 'et_title_variation_price' || c === 'ps_price' || c === 'preco' || c === 'price'
    );

    if (stockIdx !== -1 || priceIdx !== -1) {
      return {
        kind: forceInactive || isInactiveBySearchCondition ? 'sales_inactive' : 'sales_info',
        headerRowIndex: r,
        prodIdIdx,
        varIdIdx,
        stockIdx,
        priceIdx,
      };
    }
  }

  return null;
}

function parseNumber(raw: string | undefined): number | null {
  if (!raw) return null;
  const cleaned = String(raw).replace(/\s/g, '').replace(',', '.');
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export async function POST(req: Request) {
  try {
    const authErro = await verificarAdmin();
    if (authErro) return authErro;

    const uploadedSheets: { text: string; forceInactive: boolean }[] = [];
    let atualizarOriginalComMassUpdate = false;
    let desativarAusentes = false;

    const contentType = req.headers.get('content-type') || '';
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();

      for (const [field, forceInactive] of [
        ['salesFile', false],
        ['inactiveFile', true],
        ['discountFile', false],
        ['file', false],
      ] as const) {
        const f = formData.get(field) as File | null;
        if (f && typeof f.text === 'function' && f.size > 0) {
          uploadedSheets.push({ text: await f.text(), forceInactive });
        }
      }

      atualizarOriginalComMassUpdate =
        formData.get('atualizarOriginalComMassUpdate') === 'true' ||
        formData.get('atualizarPrecos') === 'true';
      desativarAusentes = formData.get('desativarAusentes') === 'true';
    } else {
      const body = await req.json().catch(() => null);
      if (body?.csvText) uploadedSheets.push({ text: String(body.csvText), forceInactive: false });
      if (body?.salesCsvText) uploadedSheets.push({ text: String(body.salesCsvText), forceInactive: false });
      if (body?.inactiveCsvText) uploadedSheets.push({ text: String(body.inactiveCsvText), forceInactive: true });
      if (body?.discountCsvText) uploadedSheets.push({ text: String(body.discountCsvText), forceInactive: false });
      atualizarOriginalComMassUpdate = Boolean(
        body?.atualizarOriginalComMassUpdate ?? body?.atualizarPrecos
      );
      desativarAusentes = Boolean(body?.desativarAusentes);
    }

    if (uploadedSheets.length === 0) {
      return NextResponse.json(
        { error: 'Envie pelo menos uma planilha CSV da Shopee (Estoque, Inativos ou discount_nominate).' },
        { status: 400 }
      );
    }

    const parsedSheets = uploadedSheets.map((item) => {
      const rows = parseCsv(item.text);
      const meta = detectSheetMeta(rows, item.forceInactive);
      return { rows, meta };
    });

    if (parsedSheets.some((s) => !s.meta)) {
      return NextResponse.json(
        {
          error:
            'Uma das planilhas não foi reconhecida. Use os CSVs exportados da Shopee (mass_update_sales_info e/ou discount_nominate).',
        },
        { status: 400 }
      );
    }

    const dbVariants = await prisma.productVariant.findMany({
      select: { id: true, productId: true },
    });
    const variantSet = new Set(dbVariants.map((v) => v.id));

    const dbProducts = await prisma.product.findMany({
      select: { id: true, variants: { select: { id: true } } },
    });
    const productMap = new Map(dbProducts.map((p) => [p.id, p.variants]));

    const resolveVariantId = (rawProdId: string, rawVarId: string): string | null => {
      if (rawVarId && variantSet.has(rawVarId)) return rawVarId;
      if (productMap.has(rawProdId)) {
        const vars = productMap.get(rawProdId) || [];
        if (vars.length === 1) return vars[0].id;
      }
      return null;
    };

    const produtosComEstoqueSync = new Set<string>();
    const produtosInativosNaShopee = new Set<string>();
    const naoEncontrados = new Set<string>();
    let estoquesAtualizados = 0;
    let precosPromocionaisAtualizados = 0;
    let tevePlanilhaEstoque = false;
    let tevePlanilhaInativos = false;

    await prisma.$transaction(async (tx) => {
      const updatesByVariant = new Map<
        string,
        { stock?: number; ativo?: boolean; price?: number; originalPrice?: number }
      >();

      const getAcc = (vid: string) => {
        if (!updatesByVariant.has(vid)) updatesByVariant.set(vid, {});
        return updatesByVariant.get(vid)!;
      };

      for (const { rows, meta } of parsedSheets) {
        if (!meta) continue;

        if (meta.kind === 'sales_inactive') {
          tevePlanilhaInativos = true;
          for (let i = meta.headerRowIndex + 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row || row.length === 0) continue;

            const rawProdId = String(row[meta.prodIdIdx] || '').replace(/\.0$/, '').trim();
            if (!rawProdId || !/^\d+$/.test(rawProdId)) continue;

            if (productMap.has(rawProdId)) {
              produtosInativosNaShopee.add(rawProdId);
            }
          }
        } else if (meta.kind === 'sales_info') {
          tevePlanilhaEstoque = true;
          for (let i = meta.headerRowIndex + 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row || row.length === 0) continue;

            const rawProdId = String(row[meta.prodIdIdx] || '').replace(/\.0$/, '').trim();
            if (!rawProdId || !/^\d+$/.test(rawProdId)) continue;

            const rawVarId =
              meta.varIdIdx !== -1 ? String(row[meta.varIdIdx] || '').replace(/\.0$/, '').trim() : '';

            const targetVariantId = resolveVariantId(rawProdId, rawVarId);
            if (!targetVariantId) {
              naoEncontrados.add(rawVarId ? `${rawProdId} (var ${rawVarId})` : rawProdId);
              continue;
            }

            produtosComEstoqueSync.add(rawProdId);

            const parsedStock =
              meta.stockIdx !== -1 ? parseNumber(row[meta.stockIdx]) : null;
            const parsedFullPrice =
              meta.priceIdx !== -1 ? parseNumber(row[meta.priceIdx]) : null;

            const acc = getAcc(targetVariantId);
            if (parsedStock !== null) {
              const stk = Math.max(0, Math.floor(parsedStock));
              acc.stock = stk;
              acc.ativo = stk > 0;
              estoquesAtualizados++;
            }

            if (
              atualizarOriginalComMassUpdate &&
              parsedFullPrice !== null &&
              parsedFullPrice > 0
            ) {
              acc.originalPrice = Number(parsedFullPrice.toFixed(2));
            }
          }
        } else if (meta.kind === 'discount_nominate') {
          for (let i = meta.headerRowIndex + 1; i < rows.length; i++) {
            const row = rows[i];
            if (!row || row.length === 0) continue;

            const rawProdId = String(row[meta.prodIdIdx] || '').replace(/\.0$/, '').trim();
            if (!rawProdId || !/^\d+$/.test(rawProdId)) continue;

            const rawVarId =
              meta.varIdIdx !== -1 ? String(row[meta.varIdIdx] || '').replace(/\.0$/, '').trim() : '';

            const targetVariantId = resolveVariantId(rawProdId, rawVarId);
            if (!targetVariantId) {
              naoEncontrados.add(rawVarId ? `${rawProdId} (var ${rawVarId})` : rawProdId);
              continue;
            }

            const discPrice = parseNumber(row[meta.discPriceIdx]);
            const origPrice =
              meta.origPriceIdx !== -1 ? parseNumber(row[meta.origPriceIdx]) : null;

            const acc = getAcc(targetVariantId);
            if (discPrice !== null && discPrice > 0) {
              acc.price = Number(discPrice.toFixed(2));
              precosPromocionaisAtualizados++;
            }
            if (origPrice !== null && origPrice > 0) {
              acc.originalPrice = Number(origPrice.toFixed(2));
            }
          }
        }
      }

      for (const [variantId, data] of updatesByVariant.entries()) {
        if (Object.keys(data).length === 0) continue;
        await tx.productVariant.update({
          where: { id: variantId },
          data,
        });
      }

      // Produtos encontrados na planilha de estoque que NÃO estão na de inativos ficam ativos
      const produtosParaAtivar = Array.from(produtosComEstoqueSync).filter(
        (id) => !produtosInativosNaShopee.has(id)
      );

      if (tevePlanilhaEstoque && produtosParaAtivar.length > 0) {
        await tx.product.updateMany({
          where: { id: { in: produtosParaAtivar } },
          data: { ativo: true },
        });
      }

      // Regra soberana: tudo que veio na planilha de Inativos/Pausados da Shopee fica ativo = false
      if (tevePlanilhaInativos && produtosInativosNaShopee.size > 0) {
        await tx.product.updateMany({
          where: { id: { in: Array.from(produtosInativosNaShopee) } },
          data: { ativo: false },
        });
      }

      // Se marcado, pausa também produtos que não vieram na planilha de estoque
      if (tevePlanilhaEstoque && desativarAusentes && produtosComEstoqueSync.size > 0) {
        await tx.product.updateMany({
          where: { id: { notIn: Array.from(produtosComEstoqueSync) } },
          data: { ativo: false },
        });
      }
    });

    const produtosAtivosFinal = Array.from(produtosComEstoqueSync).filter(
      (id) => !produtosInativosNaShopee.has(id)
    ).length;

    const produtosAusentes =
      tevePlanilhaEstoque && desativarAusentes && produtosComEstoqueSync.size > 0
        ? dbProducts.filter((p) => !produtosComEstoqueSync.has(p.id)).length
        : 0;

    return NextResponse.json({
      ok: true,
      resumo: {
        estoquesAtualizados,
        precosPromocionaisAtualizados,
        produtosAtivos: produtosAtivosFinal,
        produtosDesativados: produtosInativosNaShopee.size + produtosAusentes,
        naoEncontradosCount: naoEncontrados.size,
        naoEncontrados: Array.from(naoEncontrados).slice(0, 20),
      },
    });
  } catch (error: any) {
    console.error('❌ Erro ao sincronizar planilhas Shopee:', error);
    return NextResponse.json(
      { error: 'Erro interno ao processar planilhas da Shopee.', detalhe: error?.message },
      { status: 500 }
    );
  }
}
