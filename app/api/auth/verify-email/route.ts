// app/api/auth/verify-email/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enviarEmailBoasVindas } from '@/lib/email';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get('token');
    const emailParam = searchParams.get('email')?.trim().toLowerCase();

    if (!token && !emailParam) {
      return NextResponse.json({ error: 'Token ou e-mail de ativação não fornecido.' }, { status: 400 });
    }

    // Busca o usuário pelo token de ativação ou e-mail
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          ...(token ? [{ activationToken: token }] : []),
          ...(emailParam ? [{ email: emailParam }] : []),
        ],
      } as any,
    });

    if (!user) {
      return NextResponse.json({ error: 'Link de ativação inválido ou expirado.' }, { status: 404 });
    }

    // Se já estiver ativado
    if ((user as any).isVerified === true) {
      return NextResponse.json({
        success: true,
        ok: true,
        alreadyVerified: true,
        message: 'Sua conta já está ativada! Você já pode fazer login.',
      });
    }

    // Atualiza para ativado no banco
    await prisma.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        activationToken: null,
      } as any,
    });

    // Envia o e-mail de Boas-Vindas com o cupom de presente BIOFLOW15
    try {
      await enviarEmailBoasVindas({
        emailCliente: user.email,
        nomeCliente: user.nome || 'Cultivador',
      });
    } catch (eErr) {
      console.warn('Aviso: Falha ao enviar e-mail de boas-vindas pós-ativação:', eErr);
    }

    return NextResponse.json({
      success: true,
      ok: true,
      message: 'Conta ativada com sucesso! Seu cupom de 15% OFF de boas-vindas foi liberado.',
    });

  } catch (err: any) {
    console.error('❌ Erro na verificação de e-mail:', err);
    return NextResponse.json({ error: 'Erro interno ao ativar conta.' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  return GET(req);
}
