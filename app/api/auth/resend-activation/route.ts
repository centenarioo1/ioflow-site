// app/api/auth/resend-activation/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { enviarEmailAtivacaoConta } from '@/lib/email';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const emailClean = String(email || '').trim().toLowerCase();

    if (!emailClean) {
      return NextResponse.json({ error: 'Informe um e-mail válido.' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email: emailClean },
    });

    if (!user) {
      return NextResponse.json({
        success: true,
        message: 'Se este e-mail estiver cadastrado e pendente, você receberá o novo link de ativação em instantes.',
      });
    }

    if ((user as any).isVerified === true) {
      return NextResponse.json({
        success: true,
        alreadyVerified: true,
        message: 'Sua conta já está ativada. Você já pode fazer login!',
      });
    }

    const activationToken = crypto.randomBytes(32).toString('hex');
    await prisma.user.update({
      where: { id: user.id },
      data: { activationToken } as any,
    });

    const host = req.headers.get('host') || 'biofloworganicos.com.br';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const linkAtivacao = `${protocol}://${host}/ativar-conta?token=${activationToken}&email=${encodeURIComponent(emailClean)}`;

    await enviarEmailAtivacaoConta({
      emailCliente: emailClean,
      nomeCliente: user.nome || 'Cultivador',
      linkAtivacao,
    });

    return NextResponse.json({
      success: true,
      message: 'Novo e-mail de ativação enviado com sucesso! Verifique sua caixa de entrada e a pasta de SPAM.',
    });

  } catch (err: any) {
    console.error('❌ Erro ao reenviar e-mail de ativação:', err);
    return NextResponse.json({ error: 'Erro ao reenviar e-mail de ativação.' }, { status: 500 });
  }
}
