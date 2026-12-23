// app/api/admin/melhor-envio/cart/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';
import { products } from '@/lib/products';

export const dynamic = 'force-dynamic';

function limparDigitos(val?: string | null): string {
  return String(val || '').replace(/\D/g, '');
}

function inferirServiceId(shippingServiceName?: string | null): number {
  const nome = String(shippingServiceName || '').toLowerCase();
  if (nome.includes('mini')) return 17; // Correios Mini Envios
  if (nome.includes('sedex')) return 2; // Correios SEDEX
  if (nome.includes('pac') && !nome.includes('package')) return 1; // Correios PAC
  if (nome.includes('.com') || nome.includes('jadlog com')) return 4; // Jadlog .Com
  if (nome.includes('jadlog') || nome.includes('package')) return 3; // Jadlog .Package
  if (nome.includes('j&t') || nome.includes('jt')) return 22; // J&T Express
  if (nome.includes('loggi')) return 31; // Loggi
  if (nome.includes('azul') && nome.includes('amanh')) return 16; // Azul Cargo Amanhã
  if (nome.includes('azul')) return 15; // Azul Cargo e-commerce
  if (nome.includes('latam')) return 12; // LATAM Cargo Junto
  if (nome.includes('buslog')) return 9; // Buslog Rodoviário
  return 1; // Correios PAC padrão
}

function buscarDimensoesItem(item: any) {
  const prodId = String(item.produtoId || item.productId || '');
  const variacao = String(item.variacao || item.size || '').trim().toLowerCase();

  const produto = products.find(
    (p) => p.id === prodId || p.slug === prodId || p.name.toLowerCase() === String(item.nome || '').toLowerCase()
  );

  if (produto && Array.isArray(produto.variants) && produto.variants.length > 0) {
    const variant =
      produto.variants.find((v) => v.size.toLowerCase() === variacao) ||
      produto.variants[0];

    const pesoKg = Math.max(0.1, Number(variant.weight || 500) / 1000);
    return {
      weight: pesoKg,
      height: Math.max(2, Number(variant.dimensions?.height || 8)),
      width: Math.max(11, Number(variant.dimensions?.width || 20)),
      length: Math.max(16, Number(variant.dimensions?.length || 25)),
    };
  }

  return { weight: 0.5, height: 8, width: 20, length: 25 };
}

export async function POST(req: NextRequest) {
  try {
    const authUser = await getUsuarioLogado();
    if (!authUser) {
      return NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 });
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const isAdmin =
      authUser.role === 'ADMIN' ||
      (Boolean(adminEmail) && authUser.email?.toLowerCase() === adminEmail);

    if (!isAdmin) {
      return NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 });
    }

    const token = (process.env.MELHOR_ENVIO_TOKEN || '').trim();
    if (!token) {
      return NextResponse.json(
        { error: 'Variável MELHOR_ENVIO_TOKEN não configurada no servidor (.env).' },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || !body.orderId) {
      return NextResponse.json({ error: 'orderId é obrigatório.' }, { status: 400 });
    }

    const orderId = String(body.orderId).trim();
    const invoiceKeyRaw = String(body.invoiceKey || '').trim();
    const invoiceKeyLimpa = limparDigitos(invoiceKeyRaw);
    const dceKeyLimpa = limparDigitos(body.dceKey || '');

    if (invoiceKeyRaw && invoiceKeyLimpa.length !== 44) {
      return NextResponse.json(
        { error: `A chave da NF-e deve ter exatamente 44 dígitos numéricos (informado: ${invoiceKeyLimpa.length}).` },
        { status: 400 }
      );
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) {
      return NextResponse.json({ error: 'Pedido não encontrado.' }, { status: 404 });
    }

    const existingCartId = (order as any).melhorEnvioCartId;
    const existingProtocol = (order as any).melhorEnvioProtocol;
    const forcarReenvio = Boolean(body.forcarReenvio);

    if (existingCartId && !forcarReenvio) {
      return NextResponse.json(
        {
          error: `Este pedido já foi enviado ao Melhor Envio (Protocolo: ${existingProtocol || existingCartId}). Para enviar novamente, confirme o reenvio.`,
          alreadySent: true,
          cartId: existingCartId,
          protocol: existingProtocol || null,
        },
        { status: 409 }
      );
    }

    // Dados do remetente (configurados via variáveis de ambiente)
    const appName = (process.env.MELHOR_ENVIO_APP_NAME || 'LojaBioflow').trim();
    const fromName = (process.env.MELHOR_ENVIO_FROM_NAME || 'Bioflow Orgânicos').trim();
    const fromEmail = (
      process.env.MELHOR_ENVIO_FROM_EMAIL ||
      process.env.MELHOR_ENVIO_CONTACT_EMAIL ||
      process.env.ADMIN_EMAIL ||
      'vendas@biofloworganicos.com.br'
    ).trim();
    const fromPhone = limparDigitos(process.env.MELHOR_ENVIO_FROM_PHONE || '');
    const fromDocument = limparDigitos(process.env.MELHOR_ENVIO_FROM_DOCUMENT || '');
    const fromCompanyDoc = limparDigitos(process.env.MELHOR_ENVIO_FROM_COMPANY_DOCUMENT || '');
    const fromStateRegister = (process.env.MELHOR_ENVIO_FROM_STATE_REGISTER || '').trim();
    const fromCnae = limparDigitos(process.env.MELHOR_ENVIO_FROM_CNAE || '');
    const fromAddress = (process.env.MELHOR_ENVIO_FROM_ADDRESS || '').trim();
    const fromNumber = (process.env.MELHOR_ENVIO_FROM_NUMBER || 'S/N').trim();
    const fromComplement = (process.env.MELHOR_ENVIO_FROM_COMPLEMENT || '').trim();
    const fromDistrict = (process.env.MELHOR_ENVIO_FROM_DISTRICT || '').trim();
    const fromCity = (process.env.MELHOR_ENVIO_FROM_CITY || '').trim();
    const fromState = (process.env.MELHOR_ENVIO_FROM_STATE || '').trim().toUpperCase().slice(0, 2);
    const rawFromCep = limparDigitos(process.env.MELHOR_ENVIO_FROM_CEP || process.env.MELHOR_ENVIO_POSTAL_CODE || '');
    const fromCep = rawFromCep.length === 8 ? rawFromCep : '16600023';

    if (!fromCep || !fromAddress || !fromCity || !fromState || (!fromDocument && !fromCompanyDoc)) {
      return NextResponse.json(
        {
          error:
            'Configure os dados do remetente no .env: MELHOR_ENVIO_FROM_CEP, MELHOR_ENVIO_FROM_ADDRESS, MELHOR_ENVIO_FROM_DISTRICT, MELHOR_ENVIO_FROM_CITY, MELHOR_ENVIO_FROM_STATE e MELHOR_ENVIO_FROM_COMPANY_DOCUMENT (ou MELHOR_ENVIO_FROM_DOCUMENT).',
        },
        { status: 400 }
      );
    }

    const ehEnvioComercial = invoiceKeyLimpa.length === 44;

    if (ehEnvioComercial && fromCompanyDoc && !fromStateRegister) {
      return NextResponse.json(
        {
          error:
            'Para envio comercial com NF-e, configure MELHOR_ENVIO_FROM_STATE_REGISTER (Inscrição Estadual do remetente) no .env.',
        },
        { status: 400 }
      );
    }

    const toDocLimpo = limparDigitos(order.customerCpf);
    const toCepLimpo = limparDigitos(order.shippingCep);
    if (!toCepLimpo || toCepLimpo.length !== 8) {
      return NextResponse.json({ error: 'CEP de destino inválido ou ausente no pedido.' }, { status: 400 });
    }

    const itensRaw = Array.isArray(order.items) ? (order.items as any[]) : [];
    if (itensRaw.length === 0) {
      return NextResponse.json({ error: 'O pedido não possui itens para enviar.' }, { status: 400 });
    }

    let pesoTotalKg = 0;
    let alturaTotalCm = 0;
    let larguraMaxCm = 11;
    let comprimentoMaxCm = 16;
    let valorProdutosTotal = 0;

    const productsPayload = itensRaw.map((it) => {
      const qtd = Math.max(1, Number(it.quantity ?? it.quantidade ?? 1));
      const precoUnit = Number(it.preco ?? it.price ?? 0);
      const dims = buscarDimensoesItem(it);

      pesoTotalKg += dims.weight * qtd;
      alturaTotalCm += dims.height * qtd;
      larguraMaxCm = Math.max(larguraMaxCm, dims.width);
      comprimentoMaxCm = Math.max(comprimentoMaxCm, dims.length);
      valorProdutosTotal += precoUnit * qtd;

      const nomeItem = `${String(it.nome || it.name || 'Produto Bioflow')}${it.variacao ? ` (${it.variacao})` : ''}`;

      return {
        name: nomeItem.slice(0, 120),
        quantity: String(qtd),
        unitary_value: String(Math.max(0.01, precoUnit > 0 ? precoUnit : 1).toFixed(2)),
      };
    });

    const insuranceValue = Number(Math.max(1, valorProdutosTotal).toFixed(2));
    const serviceId = Number(body.serviceId) > 0
      ? Number(body.serviceId)
      : inferirServiceId(order.shippingServiceName);

    const numeroPedido = (order as any).orderNumber || order.id.slice(-8).toUpperCase();

    const fromObj: Record<string, any> = {
      name: fromName,
      email: fromEmail,
      phone: fromPhone,
      address: fromAddress,
      complement: fromComplement,
      number: fromNumber,
      district: fromDistrict,
      city: fromCity,
      postal_code: fromCep,
      state_abbr: fromState,
    };

    if (fromCompanyDoc) {
      fromObj.company_document = fromCompanyDoc;
      fromObj.state_register = ehEnvioComercial ? fromStateRegister : (fromStateRegister || 'ISENTO');
      if (fromCnae) fromObj.economic_activity_code = fromCnae;
    } else {
      fromObj.document = fromDocument;
    }

    const toObj: Record<string, any> = {
      name: order.customerName || 'Cliente',
      email: order.customerEmail || '',
      phone: limparDigitos(order.customerPhone),
      address: order.shippingStreet || '',
      complement: order.shippingComplement || '',
      number: order.shippingNumber || 'S/N',
      district: order.shippingNeighborhood || '',
      city: order.shippingCity || '',
      postal_code: toCepLimpo,
      country_id: 'BR',
      state_abbr: String(order.shippingState || '').trim().toUpperCase().slice(0, 2),
      state_register: 'ISENTO',
    };

    if (toDocLimpo.length === 14) {
      toObj.company_document = toDocLimpo;
    } else if (toDocLimpo.length === 11) {
      toObj.document = toDocLimpo;
    }

    const optionsObj: Record<string, any> = {
      platform: 'Bioflow Orgânicos',
      reminder: `Pedido #${numeroPedido}`,
      insurance_value: insuranceValue,
      receipt: false,
      own_hand: false,
      reverse: false,
      tags: [
        {
          tag: String(numeroPedido),
          url: null,
        },
      ],
    };

    if (ehEnvioComercial) {
      optionsObj.invoice = {
        key: invoiceKeyLimpa,
      };
    } else if (dceKeyLimpa) {
      optionsObj.dce = {
        key: dceKeyLimpa,
      };
    }

    const payload: Record<string, any> = {
      service: serviceId,
      from: fromObj,
      to: toObj,
      products: productsPayload,
      volumes: [
        {
          height: Math.min(100, Math.max(2, Math.round(alturaTotalCm))),
          width: Math.min(100, Math.max(11, Math.round(larguraMaxCm))),
          length: Math.min(100, Math.max(16, Math.round(comprimentoMaxCm))),
          weight: Number(Math.max(0.1, pesoTotalKg).toFixed(2)),
        },
      ],
      options: optionsObj,
    };

    if (Number(body.agency) > 0) {
      payload.agency = Number(body.agency);
    }

    const isSandbox = process.env.MELHOR_ENVIO_SANDBOX === 'true';
    const baseUrl = isSandbox ? 'https://sandbox.melhorenvio.com.br' : 'https://melhorenvio.com.br';

    const meRes = await fetch(`${baseUrl}/api/v2/me/cart`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'User-Agent': `${appName} (${fromEmail})`,
      },
      body: JSON.stringify(payload),
    });

    const meData = await meRes.json().catch(() => ({}));

    if (!meRes.ok) {
      const msgErro =
        meData?.message ||
        (meData?.errors ? JSON.stringify(meData.errors) : '') ||
        meData?.error ||
        `Erro ${meRes.status} ao enviar etiqueta para o Melhor Envio.`;

      return NextResponse.json(
        { error: msgErro, details: meData },
        { status: meRes.status >= 400 && meRes.status < 500 ? meRes.status : 502 }
      );
    }

    const cartId = meData?.id ? String(meData.id) : null;
    const protocol = meData?.protocol ? String(meData.protocol) : null;

    let savedInDb = false;
    try {
      await (prisma.order as any).update({
        where: { id: orderId },
        data: {
          melhorEnvioCartId: cartId,
          melhorEnvioProtocol: protocol,
          melhorEnvioInvoiceKey: ehEnvioComercial ? invoiceKeyLimpa : null,
        },
      });
      savedInDb = true;
    } catch (dbErr) {
      console.warn('Aviso: colunas melhorEnvio* ainda não existem no schema.prisma:', dbErr);
    }

    return NextResponse.json({
      ok: true,
      cartId,
      protocol,
      invoiceKey: ehEnvioComercial ? invoiceKeyLimpa : null,
      serviceId,
      comNotaFiscal: ehEnvioComercial,
      savedInDb,
      cartUrl: `${baseUrl}/carrinho`,
      melhorEnvio: meData,
    });
  } catch (error: any) {
    console.error('Erro na integração Melhor Envio Cart:', error);
    return NextResponse.json(
      { error: error?.message || 'Erro interno ao enviar pedido para o Melhor Envio.' },
      { status: 500 }
    );
  }
}
