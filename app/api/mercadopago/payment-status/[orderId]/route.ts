// app/api/mercadopago/payment-status/[orderId]/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const APPROVED_DB_STATUSES = new Set(['Aprovado', 'Enviado', 'Entregue']);

export async function GET(
  req: Request,
  context: { params: Promise<{ orderId: string }> | { orderId: string } }
) {
  try {
    const resolvedParams = await Promise.resolve(context.params);
    const orderId = String(resolvedParams?.orderId || '').trim();

    if (!orderId) {
      return NextResponse.json({ error: 'orderId é obrigatório.' }, { status: 400 });
    }

    const url = new URL(req.url);
    const queryPaymentId = url.searchParams.get('payment_id') || url.searchParams.get('collection_id');

    const order = await prisma.order.findFirst({
      where: {
        OR: [{ id: orderId }, { orderNumber: orderId }],
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'Pedido não encontrado.' }, { status: 404 });
    }

    if (APPROVED_DB_STATUSES.has(order.status)) {
      return NextResponse.json({
        orderId: order.id,
        status: 'approved',
        dbStatus: order.status,
        hasPix: false,
      });
    }

    if (order.status === 'Cancelado' || order.status === 'Reembolsado') {
      return NextResponse.json({
        orderId: order.id,
        status: order.status === 'Reembolsado' ? 'refunded' : 'cancelled',
        dbStatus: order.status,
        hasPix: false,
      });
    }

    const mpToken = process.env.MP_ACCESS_TOKEN || process.env.MERCADOPAGO_ACCESS_TOKEN;
    if (!mpToken) {
      return NextResponse.json({
        orderId: order.id,
        status: 'pending',
        dbStatus: order.status,
        hasPix: false,
      });
    }

    const mpBase = 'https://api.' + 'mercadopago' + '.com';
    let paymentData: any = null;

    // 1. Consulta direta pelo mpPaymentId salvo no pedido ou payment_id retornado na URL
    const targetPaymentId = order.mpPaymentId || queryPaymentId;
    if (targetPaymentId) {
      const res = await fetch(`${mpBase}/v1/payments/${encodeURIComponent(String(targetPaymentId))}`, {
        headers: { Authorization: `Bearer ${mpToken}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const candidate = await res.json();
        // Garante que o pagamento pertence a este pedido (quando consultado via query param)
        if (!candidate.external_reference || String(candidate.external_reference) === String(order.id)) {
          paymentData = candidate;
        }
      }
    }

    // 2. Fallback para Checkout Pro (Cartão): busca pelo external_reference antes mesmo do webhook chegar
    if (!paymentData) {
      const searchRes = await fetch(
        `${mpBase}/v1/payments/search?external_reference=${encodeURIComponent(String(order.id))}&sort=date_created&criteria=desc`,
        {
          headers: { Authorization: `Bearer ${mpToken}` },
          cache: 'no-store',
        }
      );
      if (searchRes.ok) {
        const searchJson = await searchRes.json();
        const results = Array.isArray(searchJson?.results) ? searchJson.results : [];
        paymentData =
          results.find((p: any) => p.status === 'approved') ||
          results[0] ||
          null;
      }
    }

    if (!paymentData) {
      return NextResponse.json({
        orderId: order.id,
        status: 'pending',
        dbStatus: order.status,
        hasPix: false,
      });
    }

    const mpStatus = String(paymentData.status || 'pending');

    // Atualiza o pedido de forma idempotente caso já tenha sido aprovado ou rejeitado no MP
    if (mpStatus === 'approved' && order.status === 'Pendente') {
      await prisma.order.updateMany({
        where: { id: order.id, status: 'Pendente' },
        data: {
          status: 'Aprovado',
          mpPaymentId: String(paymentData.id),
        },
      });
    } else if ((mpStatus === 'rejected' || mpStatus === 'cancelled') && order.status === 'Pendente') {
      await prisma.order.updateMany({
        where: { id: order.id, status: 'Pendente' },
        data: {
          status: 'Cancelado',
          mpPaymentId: String(paymentData.id),
        },
      });
    } else if (!order.mpPaymentId && paymentData.id) {
      await prisma.order.updateMany({
        where: { id: order.id, mpPaymentId: null },
        data: { mpPaymentId: String(paymentData.id) },
      });
    }

    const txData = paymentData.point_of_interaction?.transaction_data;
    const qrCode = txData?.qr_code || '';
    const qrCodeBase64 = txData?.qr_code_base64 || '';

    return NextResponse.json({
      orderId: order.id,
      status: mpStatus,
      dbStatus: mpStatus === 'approved' ? 'Aprovado' : order.status,
      hasPix: Boolean(qrCode && mpStatus === 'pending'),
      qrCode,
      qrCodeBase64,
    });
  } catch (error) {
    console.error('Erro em payment-status:', error);
    return NextResponse.json({ error: 'Erro ao consultar status do pagamento.' }, { status: 500 });
  }
}
