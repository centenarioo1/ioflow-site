// app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getUsuarioLogado } from '@/lib/auth';
import { serializeOrder } from '@/lib/orders';
import { prisma } from '@/lib/prisma';
import { products as staticProducts } from '@/lib/products';
import { CUPOM_BRINDE } from '@/lib/promocoes';

export async function POST(req: NextRequest) {
  try {
    // 1. Validação de Autenticação do Usuário
    const authUser = await getUsuarioLogado();
    if (!authUser) {
      return NextResponse.json({ error: 'Faça login para finalizar o pedido.' }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: 'Payload inválido.' }, { status: 400 });
    }

    const { items, frete, cupom, endereco, telefone, cpf } = body;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Carrinho vazio.' }, { status: 400 });
    }

    // 2. Consulta as variantes oficiais no Supabase para validação autêntica de preço e catálogo
    const variantIds = items
      .map((it: any) => it.variantId || it.id)
      .filter((id: any): id is string => typeof id === 'string');

    const dbVariants = await prisma.productVariant.findMany({
      where: {
        id: { in: variantIds },
      },
      include: { product: true },
    });

    const dbVariantMap = new Map(dbVariants.map((v) => [v.id, v]));

    // 3. Validação e Recálculo Estrito no Servidor (Rejeita itens inexistentes ou quantidades inválidas)
    const verifiedItems: Array<{
      produtoId: string;
      nome: string;
      variacao?: string;
      preco: number;
      quantity: number;
      variantDbId?: string;
    }> = [];

    let subtotalCalculado = 0;

    for (const rawItem of items) {
      const parsedQty = parseInt(String(rawItem.quantity || 1), 10);
      if (!Number.isFinite(parsedQty) || parsedQty < 1 || parsedQty > 999) {
        return NextResponse.json({ error: 'Quantidade inválida no carrinho.' }, { status: 400 });
      }
      const quantity = parsedQty;
      const targetVariantId = String(rawItem.variantId || rawItem.id || '');
      const dbVariant = dbVariantMap.get(targetVariantId);

      let realPrice = 0;
      let realName = '';
      let realSize = rawItem.variacao || rawItem.size;
      let realProdId = String(rawItem.productId || rawItem.produtoId || rawItem.id || '');
      let variantDbId: string | undefined = undefined;

      if (dbVariant) {
        realPrice = Number(dbVariant.price);
        realName = dbVariant.product?.name || 'Produto BIOFLOW';
        realSize = dbVariant.size || realSize;
        realProdId = dbVariant.productId || realProdId;
        variantDbId = dbVariant.id;
      } else {
        // Fallback seguro: aceita apenas se existir no catálogo oficial estático
        const staticProd = (staticProducts as any[]).find(
          (p) => String(p.id) === String(realProdId) || String(p.id) === String(rawItem.id)
        );
        const matchedVar = staticProd?.variants?.find(
          (v: any) => String(v.id) === targetVariantId || (realSize && v.size === realSize)
        );

        if (!staticProd || !matchedVar) {
          return NextResponse.json(
            { error: `Produto ou variação inválida no pedido: ${rawItem.nome || rawItem.name || targetVariantId}` },
            { status: 400 }
          );
        }

        realPrice = Number(matchedVar.price);
        realName = staticProd.nome || staticProd.name || 'Produto BIOFLOW';
        realSize = matchedVar.size;
        realProdId = String(staticProd.id);
      }

      if (!Number.isFinite(realPrice) || realPrice <= 0) {
        return NextResponse.json({ error: `Preço inválido para o item ${realName}.` }, { status: 400 });
      }

      const itemTotal = Number((realPrice * quantity).toFixed(2));
      subtotalCalculado += itemTotal;

      verifiedItems.push({
        produtoId: realProdId,
        nome: String(realName),
        variacao: realSize ? String(realSize) : undefined,
        preco: realPrice,
        quantity,
        variantDbId,
      });
    }

    const subtotal = Number(subtotalCalculado.toFixed(2));

    // 4. Pré-validação do Cupom de Desconto (a checagem atômica de limiteTotal ocorre dentro da transação)
    let desconto = 0;
    let cupomId: string | undefined;
    let cupomCodigo: string | undefined;
    let cupomLimiteTotal: number | null = null;

    if (cupom) {
      const codigo = String(cupom).trim().toUpperCase();
      const c = await prisma.cupom.findUnique({ where: { codigo } });

      const expirado = c?.dataExpiracao ? new Date() > c.dataExpiracao : false;
      const abaixoDoMinimo = c?.valorMinimo ? subtotal < c.valorMinimo : false;
      const esgotado = c?.limiteTotal ? c.usoTotal >= c.limiteTotal : false;
      const tipo = (c?.tipo || '').toLowerCase();
      const ehPercentual = tipo === 'percentual' || tipo === 'porcentagem';

      if (c && c.ativo && !expirado && !abaixoDoMinimo && !esgotado) {
        cupomId = c.id;
        cupomCodigo = c.codigo;
        cupomLimiteTotal = c.limiteTotal ?? null;

        if (codigo === CUPOM_BRINDE) {
          desconto = 0;
        } else {
          desconto = ehPercentual
            ? Number(((subtotal * c.valor) / 100).toFixed(2))
            : Math.min(c.valor, subtotal);
        }
      }
    }

    // 5. Sanitização do Frete e Total Final
    const freteNum = Math.max(0, Number(frete) || 0);
    const total = Number(Math.max(0, subtotal - desconto + freteNum).toFixed(2));

    // 6. Transação Atômica: Baixa Condicional de Estoque + Cupom Atômico + Criação do Pedido
    const result = await prisma.$transaction(async (tx) => {
      // a) Baixa atômica de estoque: impede estoque negativo sob requisições concorrentes
      for (const item of verifiedItems) {
        if (item.variantDbId) {
          const updated = await tx.productVariant.updateMany({
            where: {
              id: item.variantDbId,
              stock: { gte: item.quantity },
            },
            data: {
              stock: { decrement: item.quantity },
            },
          });

          if (updated.count === 0) {
            throw new Error(`INSUFFICIENT_STOCK:${item.nome} (${item.variacao || ''})`);
          }
        }
      }

      // b) Registro atômico do cupom (respeita limiteTotal mesmo sob concorrência)
      if (cupomId) {
        if (cupomLimiteTotal !== null) {
          const cupomUpdated = await tx.cupom.updateMany({
            where: {
              id: cupomId,
              ativo: true,
              usoTotal: { lt: cupomLimiteTotal },
            },
            data: { usoTotal: { increment: 1 } },
          });
          if (cupomUpdated.count === 0) {
            throw new Error(`COUPON_EXHAUSTED:${cupomCodigo}`);
          }
        } else {
          await tx.cupom.update({
            where: { id: cupomId },
            data: { usoTotal: { increment: 1 } },
          });
        }

        await tx.cupomUsado.create({
          data: { userId: authUser.id, cupomId },
        });
      }

      // c) Grava o Pedido com os preços e totais validados
      const order = await tx.order.create({
        data: {
          userId: authUser.id,
          customerName: authUser.nome,
          customerEmail: authUser.email,
          customerPhone: String(telefone || ''),
          customerCpf: String(cpf || ''),
          shippingCep: String(endereco?.cep || ''),
          shippingStreet: String(endereco?.rua || endereco?.street || ''),
          shippingNumber: String(endereco?.numero || endereco?.number || ''),
          shippingComplement: endereco?.complemento || endereco?.complement || null,
          shippingNeighborhood: String(endereco?.bairro || endereco?.neighborhood || ''),
          shippingCity: String(endereco?.cidade || endereco?.city || ''),
          shippingState: String(endereco?.uf || endereco?.estado || endereco?.state || ''),
          shippingCost: freteNum,
          items: verifiedItems,
          subtotal,
          desconto,
          total,
          cupomId,
          cupomCodigo,
          status: 'Pendente',
        },
      });

      return order;
    });

    const serialized = serializeOrder(result);
    return NextResponse.json({
      ok: true,
      orderId: result.id,
      orderNumber: serialized.orderNumber,
      total,
    });
  } catch (e: any) {
    const msg = String(e?.message || '');
    if (msg.startsWith('INSUFFICIENT_STOCK:')) {
      const produto = msg.replace('INSUFFICIENT_STOCK:', '');
      return NextResponse.json(
        { error: `Estoque insuficiente para o produto: ${produto}` },
        { status: 400 }
      );
    }
    if (msg.startsWith('COUPON_EXHAUSTED:')) {
      return NextResponse.json(
        { error: 'Este cupom atingiu o limite máximo de utilizações.' },
        { status: 400 }
      );
    }

    console.error('❌ Erro crítico ao criar pedido:', e);
    return NextResponse.json(
      { error: 'Erro interno ao processar pedido.', detalhe: e?.message },
      { status: 500 }
    );
  }
}
