// app/api/auth/register/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { createAuthClient } from '@/lib/supabase';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/authHelper';
import { enviarEmailAtivacaoConta } from '@/lib/email';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const nome = body.nome?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.senha || body.password;

    if (!nome || !email || !password) {
      return NextResponse.json(
        { error: 'Nome, e-mail e senha são obrigatórios.' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'A senha deve conter no mínimo 6 caracteres.' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Este e-mail já está cadastrado. Faça login para continuar.' },
        { status: 400 }
      );
    }

    // 1. Gera token seguro de ativação e hash da senha
    const activationToken = crypto.randomBytes(32).toString('hex');
    const passwordHash = hashPassword(password);

    // 2. Tenta criar a conta no Supabase Auth
    let userId: string | undefined = undefined;
    try {
      const supabase = createAuthClient();
      const { data: authData } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { nome } },
      });
      userId = authData?.user?.id;
    } catch (sbErr) {
      console.warn('⚠️ Aviso: Supabase Auth SignUp falhou ou desabilitado, continuando com banco local:', sbErr);
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const role = adminEmail && email === adminEmail ? 'ADMIN' : 'USER';

    // 3. Salva no banco Prisma com isVerified: false e token de ativação
    const dbUser = await prisma.user.create({
      data: {
        ...(userId ? { id: userId } : {}),
        nome,
        email,
        password: passwordHash,
        role,
        isVerified: false,
        activationToken,
      } as any,
    });

    // 4. Envia o e-mail formal de ativação de conta via Resend
    const host = req.headers.get('host') || 'biofloworganicos.com.br';
    const protocol = host.includes('localhost') ? 'http' : 'https';
    const linkAtivacao = `${protocol}://${host}/ativar-conta?token=${activationToken}&email=${encodeURIComponent(email)}`;

    await enviarEmailAtivacaoConta({
      emailCliente: email,
      nomeCliente: nome,
      linkAtivacao,
    });

    return NextResponse.json({
      ok: true,
      requiresActivation: true,
      message: 'Conta registrada com sucesso! Enviamos um e-mail de ativação para sua caixa de entrada.',
      email: dbUser.email,
    });

  } catch (err: any) {
    console.error('❌ Erro ao criar conta:', err);
    return NextResponse.json(
      { error: err.message || 'Erro interno no servidor ao realizar cadastro.' },
      { status: 500 }
    );
  }
}
