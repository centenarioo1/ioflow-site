// app/api/auth/session-login/route.ts
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createAuthClient } from '@/lib/supabase';
import { setSessionCookie } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const authHeader = req.headers.get('authorization') || '';
    const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const accessToken = String(body?.accessToken || bearerToken || '').trim();

    if (!accessToken) {
      return NextResponse.json(
        { error: 'Token de autenticação do Supabase é obrigatório.' },
        { status: 401 }
      );
    }

    // 🔒 Valida o token diretamente no servidor do Supabase (impede falsificação de e-mail/ID)
    const supabaseServer = createAuthClient();
    const { data: authData, error: authError } = await supabaseServer.auth.getUser(accessToken);

    if (authError || !authData?.user?.email) {
      return NextResponse.json(
        { error: 'Sessão do Supabase inválida ou expirada.' },
        { status: 401 }
      );
    }

    const supabaseUser = authData.user;
    const emailClean = supabaseUser.email!.trim().toLowerCase();
    const nomeValidado =
      String(
        supabaseUser.user_metadata?.full_name ||
        supabaseUser.user_metadata?.name ||
        body?.nome ||
        'Cultivador'
      ).trim() || 'Cultivador';

    const userSelect = {
      id: true,
      nome: true,
      email: true,
      role: true,
    };

    // 1. Busca usuário existente pelo ID do Supabase ou E-mail verificado no Prisma
    let dbUser = await prisma.user.findFirst({
      where: {
        OR: [
          { id: supabaseUser.id },
          { email: emailClean },
        ],
      },
      select: userSelect,
    });

    // 2. Cria se não existir no banco
    if (!dbUser) {
      const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      const role = adminEmail && emailClean === adminEmail ? 'ADMIN' : 'USER';

      dbUser = await prisma.user.create({
        data: {
          id: supabaseUser.id,
          nome: nomeValidado,
          email: emailClean,
          password: 'SUPABASE_AUTH_PROVIDER',
          role,
        },
        select: userSelect,
      });
    } else {
      // Preserva o dbUser.id original para não violar chaves estrangeiras com pedidos
      dbUser = await prisma.user.update({
        where: { id: dbUser.id },
        data: { nome: nomeValidado || dbUser.nome },
        select: userSelect,
      });
    }

    // 3. Gera o token HMAC e grava o cookie HttpOnly bioflow_session via helper centralizado
    await setSessionCookie(dbUser.id);

    return NextResponse.json({
      ok: true,
      user: {
        id: dbUser.id,
        nome: dbUser.nome,
        email: dbUser.email,
        role: dbUser.role,
      },
    });
  } catch (err: any) {
    console.error('❌ [API session-login] Erro interno:', err);
    return NextResponse.json(
      { error: 'Erro interno ao sincronizar sessão.' },
      { status: 500 }
    );
  }
}
