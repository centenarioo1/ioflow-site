// app/api/admin/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';
import { enviarEmailPedidoEnviado } from '@/lib/email';

export const dynamic = 'force-dynamic';

const STATUS_VALIDOS = new Set([
  'Pendente',
  'Aprovado',
  'Enviado',
  'Entregue',
  'Cancelado',
  'Reembolsado',
]);

async function verificarAdmin() {
  const authUser = await getUsuarioLogado();
  if (!authUser) {
    return { error: NextResponse.json({ error: 'Não autorizado. Faça login primeiro.' }, { status: 401 }) };
  }

  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin =
    authUser.role === 'ADMIN' ||
    (Boolean(adminEmail) && authUser.email?.toLowerCase() === adminEmail);

  if (!isAdmin) {
    return { error: NextResponse.json({ error: 'Acesso negado. Rota restrita ao administrador.' }, { status: 403 }) };
  }

  return { authUser };
}

function formatOrderForAdmin(o: any) {
  const itensRaw = Array.isArray(o.items) ? o.items : [];
  return {
    id: o.id,
    orderNumber: o.orderNumber || o.id.slice(-8).toUpperCase(),
    items: itensRaw.map((it: any) => ({
      produtoId: String(it.produtoId || it.productId || ''),
      nome: String(it.nome || it.name || 'Produto'),
      variacao: it.variacao || it.size || undefined,
      preco: Number(it.preco ?? it.price ?? 0),
      quantity: Number(it.quantity ?? it.quantidade ?? 1),
    })),
    subtotal: Number(o.subtotal || 0),
    frete: Number(o.shippingCost ?? o.frete ?? 0),
    cupom: o.cupomCodigo || o.cupom || undefined,
    desconto: Number(o.desconto || 0),
    total: Number(o.total || 0),
    status: String(o.status || 'Pendente'),
    trackingCode: o.trackingCode || '',
    melhorEnvioCartId: o.melhorEnvioCartId || '',
    melhorEnvioProtocol: o.melhorEnvioProtocol || '',
    melhorEnvioInvoiceKey: o.melhorEnvioInvoiceKey || '',
    endereco: {
      cep: o.shippingCep || '',
      rua: o.shippingStreet || '',
      numero: o.shippingNumber || '',
      complemento: o.shippingComplement || '',
      bairro: o.shippingNeighborhood || '',
      cidade: o.shippingCity || '',
      estado: o.shippingState || '',
      servico: o.shippingServiceName || '',
    },
    createdAt: o.createdAt,
    cliente: {
      nome: o.customerName || 'Cliente',
      email: o.customerEmail || '',
      telefone: o.customerPhone || '',
      cpf: o.customerCpf || '',
    },
  };
}

export async function GET() {
  try {
    const authCheck = await verificarAdmin();
    if (authCheck.error) return authCheck.error;

    const dbOrders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      orders: dbOrders.map(formatOrderForAdmin),
    });
  } catch (error: any) {
    console.error('Erro ao listar pedidos admin:', error);
    return NextResponse.json(
      { error: 'Erro interno ao buscar pedidos.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authCheck = await verificarAdmin();
    if (authCheck.error) return authCheck.error;

    const body = await req.json().catch(() => null);
    if (!body || !body.orderId) {
      return NextResponse.json({ error: 'orderId é obrigatório.' }, { status: 400 });
    }

    const orderId = String(body.orderId).trim();
    const hasStatus = typeof body.status === 'string' && body.status.trim().length > 0;
    const hasTracking = typeof body.trackingCode === 'string';
    const enviarEmail = body.enviarEmail !== false;

    if (!hasStatus && !hasTracking) {
      return NextResponse.json(
        { error: 'Informe status ou trackingCode para atualizar.' },
        { status: 400 }
      );
    }

    const updateData: Record<string, any> = {};

    if (hasStatus) {
      const novoStatus = body.status.trim();
      if (!STATUS_VALIDOS.has(novoStatus)) {
        return NextResponse.json({ error: 'Status inválido.' }, { status: 400 });
      }
      updateData.status = novoStatus;
    }

    let novoTrackingLimpo = '';
    if (hasTracking) {
      novoTrackingLimpo = body.trackingCode.trim();
      updateData.trackingCode = novoTrackingLimpo || null;
    }

    const existingOrder = await prisma.order.findUnique({ where: { id: orderId } });
    if (!existingOrder) {
      return NextResponse.json({ error: 'Pedido não encontrado.' }, { status: 404 });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: updateData,
    });

    let emailEnviado = false;
    let emailErro: string | undefined;

    if (hasTracking && novoTrackingLimpo && enviarEmail && updatedOrder.customerEmail) {
      const numeroPedido = (updatedOrder as any).orderNumber || updatedOrder.id.slice(-8).toUpperCase();
      const enderecoPartes = [
        updatedOrder.shippingStreet && `${updatedOrder.shippingStreet}, ${updatedOrder.shippingNumber || 'S/N'}`,
        updatedOrder.shippingComplement,
        updatedOrder.shippingNeighborhood,
        updatedOrder.shippingCity && updatedOrder.shippingState
          ? `${updatedOrder.shippingCity} - ${updatedOrder.shippingState}`
          : '',
        updatedOrder.shippingCep && `CEP: ${updatedOrder.shippingCep}`,
      ].filter(Boolean);

      const resEmail = await enviarEmailPedidoEnviado({
        emailCliente: updatedOrder.customerEmail,
        nomeCliente: updatedOrder.customerName || 'Cliente',
        numeroPedido,
        trackingCode: novoTrackingLimpo,
        transportadora: updatedOrder.shippingServiceName || undefined,
        enderecoEntrega: enderecoPartes.join(' · '),
      });

      emailEnviado = resEmail.ok;
      if (!resEmail.ok) {
        emailErro = resEmail.error;
      }
    }

    return NextResponse.json({
      ok: true,
      order: formatOrderForAdmin(updatedOrder),
      emailEnviado,
      emailErro,
    });
  } catch (error: any) {
    console.error('Erro ao atualizar pedido admin:', error);
    return NextResponse.json(
      { error: 'Erro interno ao atualizar pedido.' },
      { status: 500 }
    );
  }
}
