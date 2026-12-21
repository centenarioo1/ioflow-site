// app/api/mercadopago/create-preference/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { products, produtos } from '@/lib/products';
import { temFreteGratisPorValor } from '@/lib/frete';
import { CUPOM_BRINDE, calcularBrindesProgressivos } from '@/lib/promocoes';
import { enviarEmailPedidoCriado, enviarEmailAdminNovoPedido } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: 'Corpo da requisição inválido (JSON esperado)' }, { status: 400 });
    }

    const {
      items,
      userId,
      userEmail,
      userName,
      userPhone,
      userCpf,
      cupomCodigo,
      observacoes,
      shippingCost = 0,
      shippingServiceName = 'Padrão',
      address,
    } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Carrinho vazio ou formato inválido' }, { status: 400 });
    }

    if (
      !userEmail ||
      !userName ||
      !address?.cep ||
      !address?.rua ||
      !address?.numero ||
      !address?.bairro ||
      !address?.cidade ||
      !address?.estado
    ) {
      return NextResponse.json(
        { error: 'Dados do comprador (nome, e-mail) e endereço completo com CEP são obrigatórios.' },
        { status: 400 }
      );
    }

    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');

    // Separa itens de brinde enviados pelo front (recalculados no servidor) dos itens pagos
    const clientPaidItems = items.filter((it: any) => !String(it.id || '').startsWith('brinde-'));

    if (clientPaidItems.length === 0) {
      return NextResponse.json({ error: 'Nenhum produto válido no carrinho.' }, { status: 400 });
    }

    // 1. CONSULTA OFICIAL NO SUPABASE (PREÇO, IMAGEM E ESTOQUE) COM FALLBACK NO CATÁLOGO ESTÁTICO
    const variantIds = clientPaidItems
      .map((it: any) => String(it.variantId || it.id || ''))
      .filter(Boolean);

    const dbVariants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: true },
    });
    const dbVariantMap = new Map(dbVariants.map((v) => [v.id, v]));
    const catalogList = (products || produtos || []) as any[];

    let subtotalOficial = 0;
    const validatedItems: Array<{
      id: string;
      productId: string;
      variantDbId?: string;
      nome: string;
      name: string;
      title: string;
      variacao: string;
      size: string;
      preco: number;
      price: number;
      unit_price: number;
      description: string;
      quantity: number;
      currency_id: string;
      picture_url: string;
    }> = [];

    for (const clientItem of clientPaidItems) {
      const quantity = parseInt(String(clientItem.quantity || 1), 10);
      if (!Number.isFinite(quantity) || quantity < 1 || quantity > 999) {
        return NextResponse.json({ error: 'Quantidade inválida no carrinho.' }, { status: 400 });
      }

      const targetVariantId = String(clientItem.variantId || clientItem.id || '');
      const targetProdId = String(clientItem.productId || clientItem.produtoId || clientItem.id || '');
      const dbVariant = dbVariantMap.get(targetVariantId);

      let unitPrice = 0;
      let realProductName = '';
      let tamanho = String(clientItem.size || clientItem.variacao || 'Padrão');
      let realProdId = targetProdId;
      let realImage = String(clientItem.image || clientItem.imagem || clientItem.picture_url || '');
      let realDescription = String(clientItem.description || clientItem.descricao || '');
      let variantDbId: string | undefined = undefined;

      if (dbVariant) {
        unitPrice = Number(dbVariant.price);
        realProductName = dbVariant.product?.name || String(clientItem.name || clientItem.nome || 'Produto BIOFLOW');
        tamanho = dbVariant.size || tamanho;
        realProdId = dbVariant.productId || realProdId;
        realDescription = dbVariant.product?.description || realDescription;
        if (dbVariant.product?.images?.[0]) {
          realImage = dbVariant.product.images[0];
        }
        variantDbId = dbVariant.id;
      } else {
        let realVariant: any = null;
        for (const prod of catalogList) {
          if (prod?.variants && Array.isArray(prod.variants)) {
            const found = prod.variants.find(
              (v: any) => String(v.id) === targetVariantId || (String(prod.id) === targetProdId && v.size === tamanho)
            );
            if (found) {
              realVariant = found;
              realProductName = prod.name || prod.nome || 'Produto BIOFLOW';
              realProdId = String(prod.id);
              tamanho = found.size || tamanho;
              realDescription = prod.descricaoCurta || prod.description || prod.subtitulo || realDescription;
              const prodImg = prod.images?.[0] || prod.imagens?.[0];
              if (prodImg) realImage = prodImg;
              break;
            }
          }
        }

        if (!realVariant) {
          return NextResponse.json(
            { error: `Produto ou variação inválida no pedido: ${clientItem.name || clientItem.nome || targetVariantId}` },
            { status: 400 }
          );
        }
        unitPrice = Number(realVariant.price);
      }

      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        return NextResponse.json({ error: `Preço inválido para o item ${realProductName}.` }, { status: 400 });
      }

      subtotalOficial = Number((subtotalOficial + unitPrice * quantity).toFixed(2));

      let pictureUrl = '';
      if (realImage) {
        pictureUrl =
          realImage.startsWith('http://') || realImage.startsWith('https://')
            ? realImage
            : `${siteUrl}${realImage.startsWith('/') ? '' : '/'}${realImage}`;
      }

      const tituloCompleto = `${realProductName} - ${tamanho}`;
      const descricaoCurta = realDescription
        ? realDescription.substring(0, 100)
        : `Produto BIOFLOW Cultivo Orgânico - Embalagem ${tamanho}`;

      validatedItems.push({
        id: targetVariantId || realProdId,
        productId: realProdId,
        variantDbId,
        nome: realProductName,
        name: realProductName,
        title: tituloCompleto,
        variacao: tamanho,
        size: tamanho,
        preco: unitPrice,
        price: unitPrice,
        unit_price: unitPrice,
        description: descricaoCurta,
        quantity,
        currency_id: 'BRL',
        picture_url: pictureUrl,
      });
    }

    // 2. REVALIDAÇÃO DE CUPOM NO BANCO DE DADOS
    let cupomId: string | undefined = undefined;
    let cupomLimiteTotal: number | null = null;
    let cupomCodigoValidado: string | null = null;
    let valorDesconto = 0;
    let ehFreteGratisCupom = false;

    if (cupomCodigo) {
      const cdgUpper = String(cupomCodigo).toUpperCase().trim();
      const cupom = await prisma.cupom.findUnique({
        where: { codigo: cdgUpper },
      });

      const expirado = cupom?.dataExpiracao ? new Date() > cupom.dataExpiracao : false;
      const abaixoDoMinimo = cupom?.valorMinimo ? subtotalOficial < cupom.valorMinimo : false;
      const esgotado = cupom?.limiteTotal ? cupom.usoTotal >= cupom.limiteTotal : false;

      if (cupom && cupom.ativo && !expirado && !abaixoDoMinimo && !esgotado) {
        cupomId = cupom.id;
        cupomLimiteTotal = cupom.limiteTotal ?? null;
        cupomCodigoValidado = cupom.codigo;

        const tipo = (cupom.tipo || '').toLowerCase();
        const ehPercentual = tipo === 'percentual' || tipo === 'porcentagem';
        ehFreteGratisCupom = tipo === 'frete_gratis' || cdgUpper === 'FRETEGRATIS';

        if (cdgUpper === CUPOM_BRINDE) {
          valorDesconto = 0;
        } else {
          valorDesconto = ehPercentual
            ? Number(((subtotalOficial * cupom.valor) / 100).toFixed(2))
            : Math.min(cupom.valor, subtotalOficial);
        }
      }
    }

    // Adiciona os brindes progressivos oficiais recalculados no servidor se o cupom PRESENTEORGANICO20 foi validado
    if (cupomCodigoValidado === CUPOM_BRINDE) {
      const { brindes } = calcularBrindesProgressivos(validatedItems);
      for (const brinde of brindes) {
        const imgBrinde = brinde.image?.startsWith('http')
          ? brinde.image
          : `${siteUrl}${brinde.image?.startsWith('/') ? '' : '/'}${brinde.image || 'products/substrato.jpg'}`;

        validatedItems.push({
          id: `brinde-${brinde.productId}-${brinde.unidade.toLowerCase()}-${brinde.brindeQuantidade}`,
          productId: brinde.productId,
          nome: `+${brinde.brindeQuantidade}${brinde.unidade} ${brinde.nomeBase}`,
          name: `+${brinde.brindeQuantidade}${brinde.unidade} ${brinde.nomeBase}`,
          title: `+${brinde.brindeQuantidade}${brinde.unidade} ${brinde.nomeBase} (BRINDE)`,
          variacao: `+${brinde.brindeQuantidade}${brinde.unidade} BRINDE`,
          size: `+${brinde.brindeQuantidade}${brinde.unidade} BRINDE`,
          preco: 0,
          price: 0,
          unit_price: 0,
          description: `Brinde progressivo cupom ${CUPOM_BRINDE}`,
          quantity: 1,
          currency_id: 'BRL',
          picture_url: imgBrinde,
        });
      }
    }

    // 3. REVALIDAÇÃO ESTRITA DE FRETE NO SERVIDOR (lib/frete.ts — regra híbrida SP / Brasil + teto R$ 25)
    const subtotalLiquido = Math.max(0, Number((subtotalOficial - valorDesconto).toFixed(2)));
    const ufDestino = String(address?.estado || '').trim().toUpperCase();
    const elegivelSubsidioFrete = temFreteGratisPorValor(subtotalLiquido, ufDestino);

    let valorFreteCobrado = Math.max(0, Number(shippingCost || 0));
    if (ehFreteGratisCupom) {
      valorFreteCobrado = 0;
    } else if (elegivelSubsidioFrete && valorFreteCobrado >= 0) {
      // Elegível ao subsídio de até R$ 25,00: aceita R$ 0 (quando <= R$ 25) ou a diferença paga pelo cliente
      valorFreteCobrado = Number(valorFreteCobrado.toFixed(2));
    } else if (!elegivelSubsidioFrete && valorFreteCobrado <= 0) {
      return NextResponse.json(
        { error: 'Calcule e selecione uma opção de frete válida antes de finalizar o pedido.' },
        { status: 400 }
      );
    }

    const totalOficial = Math.max(
      0.01,
      Number((subtotalOficial - valorDesconto + valorFreteCobrado).toFixed(2))
    );

    // 4. VALIDAÇÃO DE USER_ID
    let validUserId: string | null = null;
    if (userId) {
      try {
        const userExists = await prisma.user.findUnique({
          where: { id: String(userId) },
        });
        if (userExists) {
          validUserId = userExists.id;
        }
      } catch (uErr) {
        console.warn('Aviso: Não foi possível verificar o userId no banco:', uErr);
      }
    }

    // 5. TRANSAÇÃO ATÔMICA: BAIXA DE ESTOQUE + CUPOM + CRIAÇÃO DO PEDIDO
    const order = await prisma.$transaction(async (tx) => {
      for (const item of validatedItems) {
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
            throw new Error(`INSUFFICIENT_STOCK:${item.nome} (${item.variacao})`);
          }
        }
      }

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
            throw new Error(`COUPON_EXHAUSTED:${cupomCodigoValidado}`);
          }
        } else {
          await tx.cupom.update({
            where: { id: cupomId },
            data: { usoTotal: { increment: 1 } },
          });
        }

        if (validUserId) {
          await tx.cupomUsado.create({
            data: { userId: validUserId, cupomId },
          });
        }
      }

      return tx.order.create({
        data: {
          userId: validUserId,
          customerName: userName,
          customerEmail: userEmail,
          customerPhone: String(userPhone || ''),
          customerCpf: String(userCpf || ''),
          shippingCep: String(address.cep || ''),
          shippingStreet: String(address.rua || ''),
          shippingNumber: String(address.numero || ''),
          shippingComplement: String(address.complemento || ''),
          shippingNeighborhood: String(address.bairro || ''),
          shippingCity: String(address.cidade || ''),
          shippingState: String(address.estado || ''),
          shippingServiceName: shippingServiceName || 'Padrão',
          shippingCost: valorFreteCobrado,
          items: validatedItems as any,
          subtotal: subtotalOficial,
          desconto: valorDesconto,
          total: totalOficial,
          cupomId,
          cupomCodigo: cupomCodigoValidado,
          paymentMethod: 'Checkout Pro (Cartão / MP)',
          status: 'Pendente',
        },
      });
    });

    const orderId = order.id;
    const token = process.env.MP_ACCESS_TOKEN || process.env.MERCADOPAGO_ACCESS_TOKEN;

    if (!token) {
      return NextResponse.json({
        success: true,
        orderId,
        initPoint: `${siteUrl}/dashboard?pedido=${orderId}`,
        message: 'Pedido registrado localmente (MP_ACCESS_TOKEN ausente nas variáveis de ambiente).',
      });
    }

    const isTestToken = token.startsWith('TEST-');

    // 6. MONTAGEM DOS ITENS NO MERCADO PAGO (apenas itens com valor > 0; desconto aplicado proporcionalmente se houver)
    const mpItems: any[] = [];

    if (valorDesconto > 0) {
      // Quando há cupom de desconto em reais, envia o resumo líquido dos produtos para o total bater com totalOficial
      const totalProdutosLiquido = Math.max(0.01, Number((subtotalOficial - valorDesconto).toFixed(2)));
      mpItems.push({
        id: `pedido-${orderId}`,
        title: `Produtos BIOFLOW (com cupom ${cupomCodigoValidado})`,
        description: validatedItems.map((i) => `${i.quantity}x ${i.nome} (${i.variacao})`).join(', ').substring(0, 250),
        quantity: 1,
        currency_id: 'BRL',
        unit_price: totalProdutosLiquido,
        category_id: 'others',
      });
    } else {
      for (const item of validatedItems) {
        if (item.unit_price <= 0) continue; // MP Checkout Pro rejeita item com preço 0
        const mpItem: any = {
          id: item.id,
          title: item.title,
          description: item.description,
          quantity: item.quantity,
          currency_id: 'BRL',
          unit_price: item.unit_price,
          category_id: 'others',
        };
        if (item.picture_url) {
          mpItem.picture_url = item.picture_url;
        }
        mpItems.push(mpItem);
      }
    }

    if (valorFreteCobrado > 0) {
      mpItems.push({
        id: 'shipping-cost',
        title: `Frete - ${shippingServiceName}`,
        description: `Envio para o CEP ${address.cep}`,
        quantity: 1,
        currency_id: 'BRL',
        unit_price: valorFreteCobrado,
        category_id: 'others',
      });
    }

    const mpUrl = process.env.MP_CHECKOUT_URL || 'https://api.mercadopago.com/checkout/preferences';

    const preferencePayload: Record<string, any> = {
      items: mpItems,
      payer: {
        name: userName,
        email: userEmail,
        identification: userCpf
          ? {
              type: 'CPF',
              number: String(userCpf).replace(/\D/g, ''),
            }
          : undefined,
      },
      external_reference: orderId,
      statement_descriptor: 'BIOFLOW',
      auto_return: 'approved',
      back_urls: {
        success: `${siteUrl}/dashboard?pedido=${orderId}&status=approved`,
        pending: `${siteUrl}/dashboard?pedido=${orderId}&status=pending`,
        failure: `${siteUrl}/carrinho?pedido=${orderId}&status=failure`,
      },
    };

    if (!siteUrl.includes('localhost')) {
      preferencePayload.notification_url = `${siteUrl}/api/mercadopago/webhook`;
    }

    const preferenceRes = await fetch(mpUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(preferencePayload),
    });

    if (!preferenceRes.ok) {
      const errorDetail = await preferenceRes.text();
      console.error('Erro na API do Mercado Pago:', preferenceRes.status, errorDetail);
      return NextResponse.json({
        success: true,
        orderId,
        initPoint: `${siteUrl}/dashboard?pedido=${orderId}`,
        warning: 'Não foi possível gerar link externo do Mercado Pago, direcionando ao dashboard.',
      });
    }

    const preferenceData = await preferenceRes.json();

    const redirectUrl = isTestToken
      ? preferenceData.sandbox_init_point || preferenceData.init_point
      : preferenceData.init_point || preferenceData.sandbox_init_point;

    if (preferenceData.id) {
      try {
        await prisma.order.update({
          where: { id: orderId },
          data: { mpPreferenceId: String(preferenceData.id) },
        });
      } catch (prefErr) {
        console.warn('Aviso: Falha ao salvar mpPreferenceId no pedido:', prefErr);
      }
    }

    // 7. DISPARO DOS E-MAILS INICIAIS VIA RESEND (pedido criado + alerta admin)
    try {
      const emailItems = validatedItems.map((it) => ({
        nome: it.nome || it.name || 'Produto Bioflow',
        quantidade: Number(it.quantity || 1),
        preco: Number(it.price || it.preco || 0),
        variacao: it.variacao || it.size || '',
      }));

      const enderecoFormatado = [
        `${address.rua || ''}, ${address.numero || ''}`,
        address.complemento ? `(${address.complemento})` : '',
        `${address.bairro || ''} - ${address.cidade || ''}/${address.estado || ''}`,
        `CEP: ${address.cep || ''}`,
      ]
        .filter(Boolean)
        .join(', ');

      await enviarEmailPedidoCriado({
        emailCliente: userEmail,
        nomeCliente: userName || 'Cultivador',
        numeroPedido: orderId.slice(-6).toUpperCase(),
        itens: emailItems,
        valorTotal: totalOficial,
        metodoPagamento: 'Cartão / Checkout Pro',
        linkPagamento: redirectUrl || undefined,
        enderecoEntrega: enderecoFormatado,
      });

      await enviarEmailAdminNovoPedido({
        numeroPedido: orderId.slice(-6).toUpperCase(),
        nomeCliente: userName,
        emailCliente: userEmail,
        telefoneCliente: userPhone,
        cpfCliente: userCpf,
        itens: emailItems,
        valorTotal: totalOficial,
        metodoPagamento: 'Cartão / Checkout Pro',
        enderecoEntrega: enderecoFormatado,
        cupomCodigo: cupomCodigoValidado || undefined,
        observacoes: observacoes || undefined,
      });
    } catch (emailErr) {
      console.error('[Create Preference] Falha ao enviar e-mails via Resend:', emailErr);
    }

    return NextResponse.json({
      success: true,
      orderId,
      initPoint: redirectUrl || `${siteUrl}/dashboard?pedido=${orderId}`,
    });
  } catch (error: any) {
    const msg = String(error?.message || '');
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

    console.error('Erro crítico no processamento do checkout:', error);
    return NextResponse.json(
      { error: `Erro ao processar checkout: ${error?.message || 'Erro interno no servidor'}` },
      { status: 500 }
    );
  }
}
