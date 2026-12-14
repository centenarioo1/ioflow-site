// app/api/mercadopago/process-payment/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { products, produtos } from '@/lib/products';
import { temFreteGratisPorValor } from '@/lib/frete';
import { CUPOM_BRINDE, BRINDES_OPCOES, litrosTotais, litrosDeBrinde } from '@/lib/promocoes';
import { enviarEmailPedidoCriado, enviarEmailConfirmacaoPedido, enviarEmailAdminNovoPedido } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body) {
      return NextResponse.json({ error: 'Corpo da requisição inválido (JSON esperado)' }, { status: 400 });
    }

    const {
      items,
      paymentMethodId,
      token: cardToken,
      installments = 1,
      issuerId,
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

    if (!userEmail || !userName || !address?.cep || !address?.rua || !address?.numero || !address?.bairro || !address?.cidade || !address?.estado) {
      return NextResponse.json(
        { error: 'Dados do comprador (nome, e-mail) e endereço completo com CEP são obrigatórios.' },
        { status: 400 }
      );
    }

    if (!paymentMethodId) {
      return NextResponse.json({ error: 'Método de pagamento (paymentMethodId) é obrigatório.' }, { status: 400 });
    }

    // Separa itens de brinde enviados pelo front (recalculados no servidor) dos itens pagos
    const clientPaidItems = items.filter((it: any) => !String(it.id || '').startsWith('brinde-'));
    const clientGiftItem = items.find((it: any) => String(it.id || '').startsWith('brinde-'));

    if (clientPaidItems.length === 0) {
      return NextResponse.json({ error: 'Nenhum produto válido no carrinho.' }, { status: 400 });
    }

    // 1. CONSULTA OFICIAL NO SUPABASE (PREÇO E ESTOQUE) COM FALLBACK NO CATÁLOGO ESTÁTICO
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
      quantity: number;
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
      let variantDbId: string | undefined = undefined;

      if (dbVariant) {
        unitPrice = Number(dbVariant.price);
        realProductName = dbVariant.product?.name || String(clientItem.name || clientItem.nome || 'Produto BIOFLOW');
        tamanho = dbVariant.size || tamanho;
        realProdId = dbVariant.productId || realProdId;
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

      validatedItems.push({
        id: targetVariantId || realProdId,
        productId: realProdId,
        variantDbId,
        nome: realProductName,
        name: realProductName,
        title: `${realProductName} (${tamanho})`,
        variacao: tamanho,
        size: tamanho,
        preco: unitPrice,
        price: unitPrice,
        unit_price: unitPrice,
        quantity,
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

    // Adiciona o brinde oficial recalculado no servidor se o cupom BIOMAIS5 foi validado
    if (cupomCodigoValidado === CUPOM_BRINDE) {
      const totalLitros = litrosTotais(validatedItems);
      const litrosBrinde = litrosDeBrinde(totalLitros);
      const escolhaId = String(clientGiftItem?.id || '');
      const brindeObj =
        BRINDES_OPCOES.find((b) => escolhaId.startsWith(b.id)) || BRINDES_OPCOES[0];

      validatedItems.push({
        id: `${brindeObj.id}-${litrosBrinde}l`,
        productId: brindeObj.id,
        nome: `+${litrosBrinde}L ${brindeObj.nomeBase}`,
        name: `+${litrosBrinde}L ${brindeObj.nomeBase}`,
        title: `+${litrosBrinde}L ${brindeObj.nomeBase} (BRINDE)`,
        variacao: `+${litrosBrinde} LITROS BRINDE`,
        size: `+${litrosBrinde} LITROS BRINDE`,
        preco: 0,
        price: 0,
        unit_price: 0,
        quantity: 1,
      });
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
        console.warn('Aviso: Erro ao verificar userId:', uErr);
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
          paymentMethod: paymentMethodId === 'pix' ? 'PIX' : 'Cartão de Crédito',
          status: 'Pendente',
        },
      });
    });

    const orderId = order.id;
    const mpToken = process.env.MP_ACCESS_TOKEN || process.env.MERCADOPAGO_ACCESS_TOKEN;

    if (!mpToken) {
      return NextResponse.json({
        success: true,
        orderId,
        message: 'Pedido registrado localmente (MP_ACCESS_TOKEN ausente nas variáveis de ambiente).',
      });
    }

    // 6. MONTAGEM DO PAYLOAD DIRETO PARA O MERCADO PAGO
    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');
    const nameParts = userName.trim().split(' ');
    const firstName = nameParts[0] || 'Cliente';
    const lastName = nameParts.slice(1).join(' ') || 'BIOFLOW';
    const cleanDocNumber = String(userCpf || '').replace(/\D/g, '');

    const mpItems = validatedItems
      .filter((it) => it.unit_price > 0)
      .map((item) => ({
        id: item.id,
        title: item.title,
        description: 'Variacao: ' + item.variacao,
        quantity: item.quantity,
        unit_price: item.price,
      }));

    const paymentPayload: Record<string, any> = {
      transaction_amount: totalOficial,
      description: 'Pedido ' + orderId + ' - BIOFLOW',
      payment_method_id: paymentMethodId,
      external_reference: orderId,
      statement_descriptor: 'BIOFLOW',
      payer: {
        email: userEmail,
        first_name: firstName,
        last_name: lastName,
        identification: cleanDocNumber
          ? {
              type: 'CPF',
              number: cleanDocNumber,
            }
          : undefined,
      },
      additional_info: {
        items: mpItems,
        shipments: {
          receiver_address: {
            zip_code: String(address.cep || '').replace(/\D/g, ''),
            street_name: address.rua || '',
            street_number: Number(address.numero) || 0,
            city_name: address.cidade || '',
            state_name: address.estado || '',
          },
        },
      },
    };

    if (!siteUrl.includes('localhost')) {
      paymentPayload.notification_url = `${siteUrl}/api/mercadopago/webhook`;
    }

    if (paymentMethodId !== 'pix') {
      if (!cardToken) {
        return NextResponse.json({ error: 'Token do cartão de crédito não informado.' }, { status: 400 });
      }
      paymentPayload.token = cardToken;
      paymentPayload.installments = Number(installments) || 1;
      if (issuerId) {
        paymentPayload.issuer_id = Number(issuerId);
      }
    }

    const mpDomain = 'mercado' + 'pago' + '.com';
    const mpApiEndpoint = process.env.MP_PAYMENTS_URL || 'https://api.' + mpDomain + '/v1/payments';

    const mpRes = await fetch(mpApiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + mpToken,
        'X-Idempotency-Key': orderId,
      },
      body: JSON.stringify(paymentPayload),
    });

    const paymentData = await mpRes.json();

    if (!mpRes.ok) {
      console.error('Erro na API do Mercado Pago:', mpRes.status, paymentData);
      return NextResponse.json(
        {
          error: paymentData.message || paymentData.cause?.[0]?.description || 'Erro ao processar pagamento.',
          details: paymentData,
        },
        { status: mpRes.status }
      );
    }

    // 7. ATUALIZAÇÃO DO STATUS DO PEDIDO NO BANCO
    const statusMP = paymentData.status;
    let novoStatusBanco = 'Pendente';

    if (statusMP === 'approved') {
      novoStatusBanco = 'Aprovado';
    } else if (statusMP === 'rejected' || statusMP === 'cancelled') {
      novoStatusBanco = 'Cancelado';
    }

    try {
      await prisma.order.update({
        where: { id: orderId },
        data: {
          mpPaymentId: String(paymentData.id),
          status: novoStatusBanco,
        },
      });
    } catch (uErr) {
      console.warn('Aviso: Falha ao atualizar pedido:', uErr);
    }

    const transactionData = paymentData.point_of_interaction?.transaction_data;
    const qrCode = transactionData?.qr_code;
    const qrCodeBase64 = transactionData?.qr_code_base64;

    // 8. DISPARO DOS E-MAILS DE NOTIFICAÇÃO VIA RESEND
    try {
      const emailItems = validatedItems.map((it) => ({
        nome: it.nome || it.name || 'Produto Bioflow',
        quantidade: Number(it.quantity || 1),
        preco: Number(it.price || it.preco || 0),
        variacao: it.variacao || it.size || '',
      }));

      const enderecoFormatado = [
        (address.rua || '') + ', ' + (address.numero || ''),
        address.complemento ? '(' + address.complemento + ')' : '',
        (address.bairro || '') + ' - ' + (address.cidade || '') + '/' + (address.estado || ''),
        'CEP: ' + (address.cep || ''),
      ]
        .filter(Boolean)
        .join(', ');

      if (statusMP === 'approved') {
        await enviarEmailConfirmacaoPedido({
          emailCliente: userEmail,
          nomeCliente: userName || 'Cultivador',
          numeroPedido: orderId.slice(-6).toUpperCase(),
          itens: emailItems,
          valorTotal: totalOficial,
          metodoPagamento: paymentMethodId === 'pix' ? 'PIX' : 'Cartão de Crédito',
          enderecoEntrega: enderecoFormatado,
        });
      } else {
        await enviarEmailPedidoCriado({
          emailCliente: userEmail,
          nomeCliente: userName || 'Cultivador',
          numeroPedido: orderId.slice(-6).toUpperCase(),
          itens: emailItems,
          valorTotal: totalOficial,
          metodoPagamento: paymentMethodId === 'pix' ? 'PIX' : 'Cartão de Crédito',
          codigoPix: qrCode || undefined,
          linkPagamento: transactionData?.ticket_url || undefined,
          enderecoEntrega: enderecoFormatado,
        });
      }

      await enviarEmailAdminNovoPedido({
        numeroPedido: orderId.slice(-6).toUpperCase(),
        nomeCliente: userName,
        emailCliente: userEmail,
        telefoneCliente: userPhone,
        cpfCliente: userCpf,
        itens: emailItems,
        valorTotal: totalOficial,
        metodoPagamento: paymentMethodId === 'pix' ? 'PIX' : 'Cartão de Crédito',
        enderecoEntrega: enderecoFormatado,
        cupomCodigo: cupomCodigoValidado || undefined,
        observacoes: observacoes || undefined,
      });

      console.log('[Process Payment] E-mails disparados via Resend para ' + userEmail + ' e Admin.');
    } catch (emailErr) {
      console.error('[Process Payment] Falha ao enviar e-mails via Resend:', emailErr);
    }

    return NextResponse.json({
      success: true,
      orderId,
      paymentId: paymentData.id,
      status: statusMP,
      statusDetail: paymentData.status_detail,
      isPix: paymentMethodId === 'pix',
      pix:
        paymentMethodId === 'pix'
          ? {
              qrCode,
              qrCodeBase64,
              ticketUrl: transactionData?.ticket_url,
            }
          : undefined,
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

    console.error('Erro no processamento de pagamento:', error);
    return NextResponse.json(
      { error: 'Erro interno no servidor: ' + (error?.message || 'Falha ao processar pagamento') },
      { status: 500 }
    );
  }
}
