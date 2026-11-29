// app/api/auth/register/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { createAuthClient } from '@/lib/supabase';
import { prisma } from '@/lib/prisma';
import { hashPassword } from '@/lib/authHelper';
import { enviarEmailBoasVindas } from '@/lib/email';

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

    // 1. Tenta cadastrar no Supabase Auth
    let userId: string | undefined = undefined;
    let requiresEmailConfirmation = false;

    try {
      const supabase = createAuthClient();
      const { data: authData } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { nome },
        },
      });

      if (authData?.user) {
        userId = authData.user.id;
        // Se a sessão for nula e existirem identidades, o Supabase exige confirmação de e-mail
        if (!authData.session && authData.user.identities && authData.user.identities.length > 0) {
          requiresEmailConfirmation = true;
        }
      }
    } catch (sbErr) {
      console.warn('⚠️ Aviso no Supabase Auth SignUp (prosseguindo com autenticação nativa):', sbErr);
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const role = adminEmail && email === adminEmail ? 'ADMIN' : 'USER';

    // 2. Criptografa a senha para verificação local no login nativo
    const hashedPassword = hashPassword(password);

    // 3. Salva o usuário no PostgreSQL via Prisma
    const dbUser = await prisma.user.create({
      data: {
        ...(userId ? { id: userId } : {}),
        nome,
        email,
        password: hashedPassword, // 🟢 Criptografia PBKDF2 real para o /api/auth/login funcionar!
        role,
      },
    });

    // 4. Envia e-mail de boas-vindas / ativador via Resend (vendas@biofloworganicos.com.br)
    try {
      await enviarEmailBoasVindas({
        emailCliente: email,
        nomeCliente: nome,
      });
    } catch (emailErr) {
      console.warn('⚠️ Falha ao enviar e-mail de boas-vindas via Resend:', emailErr);
    }

    const mensagemSucesso = requiresEmailConfirmation
      ? 'Conta criada! Enviamos um e-mail de confirmação para o seu endereço. Verifique sua caixa de entrada para ativar a conta.'
      : 'Conta criada com sucesso! Enviamos um e-mail de boas-vindas com seu cupom especial.';

    return NextResponse.json({
      ok: true,
      requiresEmailConfirmation,
      message: mensagemSucesso,
      user: {
        id: dbUser.id,
        nome: dbUser.nome,
        email: dbUser.email,
        role: dbUser.role,
      },
    });

  } catch (err: any) {
    console.error('❌ Erro ao criar conta:', err);
    return NextResponse.json(
      { error: err.message || 'Erro interno no servidor ao realizar cadastro.' },
      { status: 500 }
    );
  }
}
