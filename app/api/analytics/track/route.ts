// app/api/analytics/track/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUsuarioLogado } from '@/lib/auth';

const ALLOWED_TYPES = new Set([
  'VISIT',
  'PRODUCT_CLICK',
  'ADD_TO_CART',
  'CALCULATE_SHIPPING',
  'BEGIN_CHECKOUT',
]);

const BOT_REGEX =
  /bot|crawl|spider|slurp|headless|lighthouse|bingpreview|facebookexternalhit|whatsapp|telegrambot|uptimerobot|pingdom|ahrefs|semrush/i;

export async function POST(req: Request) {
  try {
    const userAgent = req.headers.get('user-agent') || '';
    if (BOT_REGEX.test(userAgent)) {
      return NextResponse.json({ success: true, ignored: 'bot' });
    }

    // Evita que testes do administrador sujem as métricas da loja
    try {
      const authUser = await getUsuarioLogado();
      const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      if (
        authUser &&
        (authUser.role === 'ADMIN' ||
          (adminEmail && authUser.email?.toLowerCase() === adminEmail))
      ) {
        return NextResponse.json({ success: true, ignored: 'admin' });
      }
    } catch {
      // visitante anônimo segue normalmente
    }

    const body = await req.json().catch(() => null);
    if (!body || !body.type) {
      return NextResponse.json({ error: 'Tipo de evento inválido.' }, { status: 400 });
    }

    const normalizedType = String(body.type).trim().toUpperCase();
    if (!ALLOWED_TYPES.has(normalizedType)) {
      return NextResponse.json({ error: 'Tipo de evento não suportado.' }, { status: 400 });
    }

    const { productId, productName, sessionId } = body;

    await prisma.analyticsEvent.create({
      data: {
        type: normalizedType,
        productId: productId ? String(productId) : null,
        productName: productName ? String(productName) : null,
        sessionId: sessionId ? String(sessionId).slice(0, 120) : null,
        createdAt: new Date(),
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.warn('⚠️ Erro ao registrar evento de analytics:', error);
    return NextResponse.json({ error: 'Falha ao registrar métrica.' }, { status: 500 });
  }
}
