// app/cadastro/page.tsx
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, User, Mail, Lock, Phone, CreditCard, ShieldAlert, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

function CadastroContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawRedirect = searchParams.get('redirect');
  const [redirectTarget, setRedirectTarget] = useState(rawRedirect || '/dashboard');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');

  const [loading, setLoading] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  useEffect(() => {
    try {
      const pendingRaw = localStorage.getItem('bioflow_pending_checkout');
      if (pendingRaw) {
        const pending = JSON.parse(pendingRaw);
        if (!telefone && pending.telefone) setTelefone(pending.telefone);
        if (!cpf && pending.cpf) setCpf(pending.cpf);
        if (!rawRedirect) setRedirectTarget('/carrinho?checkout=auto');
      }
    } catch {}
  }, [rawRedirect]);

  const handleCadastroGoogle = async () => {
    setErro('');
    setLoadingGoogle(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirectTarget)}`,
          queryParams: {
            access_type: 'offline',
            prompt: 'select_account consent',
          },
        },
      });
      if (error) throw error;
    } catch (err: any) {
      setErro(err.message || 'Erro ao conectar com o Google.');
      setLoadingGoogle(false);
    }
  };
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [emailCadastrado, setEmailCadastrado] = useState('');
  const [autoEntrando, setAutoEntrando] = useState(false);


  // Sincronização em 1 aba: ao clicar no link de ativação no e-mail (que abre outra aba),
  // esta aba recebe o sinal, faz o login automático e segue direto para o destino (ex: Pix).
  useEffect(() => {
    if (!sucesso || !emailCadastrado) return;

    let jaExecutou = false;

    const entrarAutomaticamente = async () => {
      if (jaExecutou) return;
      jaExecutou = true;
      setAutoEntrando(true);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailCadastrado, password: senha }),
        });
        const data = await res.json();
        if (res.ok && data.user) {
          localStorage.setItem(
            'user_session',
            JSON.stringify({
              id: data.user.id,
              nome: data.user.nome || data.user.name,
              email: data.user.email,
              role: data.user.role || 'USER',
              telefone: data.user.phone || telefone.trim() || '',
              cpf: data.user.cpf || cpf.replace(/\D/g, '') || '',
            })
          );
          router.push(redirectTarget || '/dashboard');
          return;
        }
      } catch {
        // fallback para tela de login se falhar
      }
      setAutoEntrando(false);
      router.push(
        redirectTarget && redirectTarget !== '/dashboard'
          ? `/login?redirect=${encodeURIComponent(redirectTarget)}`
          : '/login'
      );
    };

    let bc: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        bc = new BroadcastChannel('bioflow_auth');
        bc.onmessage = (ev) => {
          const msg = ev.data;
          if (!msg) return;
          if (msg.type === 'PING_WAITING') {
            bc?.postMessage({ type: 'TAB_WAITING', email: emailCadastrado });
          } else if (msg.type === 'ACCOUNT_ACTIVATED') {
            if (!msg.email || msg.email.toLowerCase() === emailCadastrado.toLowerCase()) {
              bc?.postMessage({ type: 'TAB_WAITING', email: emailCadastrado });
              entrarAutomaticamente();
            }
          }
        };
      }
    } catch {}

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'bioflow_account_activated' && e.newValue) {
        try {
          const payload = JSON.parse(e.newValue);
          if (!payload.email || payload.email.toLowerCase() === emailCadastrado.toLowerCase()) {
            entrarAutomaticamente();
          }
        } catch {}
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      window.removeEventListener('storage', onStorage);
      try {
        bc?.close();
      } catch {}
    };
  }, [sucesso, emailCadastrado, senha, telefone, cpf, redirectTarget, router]);

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setSucesso(false);

    if (!nome.trim() || !email.trim() || !senha.trim()) {
      setErro('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve conter no mínimo 6 caracteres.');
      return;
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas digitadas não são iguais.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          email: email.trim(),
          senha: senha
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erro ao realizar cadastro.');
      }

      setEmailCadastrado(email.trim().toLowerCase());

      const sessaoSugerida = {
        nome: nome.trim(),
        email: email.trim().toLowerCase(),
        telefone: telefone.trim(),
        cpf: cpf.replace(/\D/g, '')
      };
      localStorage.setItem('cadastro_temporario', JSON.stringify(sessaoSugerida));

      setSucesso(true);

    } catch (err: any) {
      setErro(err.message || 'Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f4ee', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ width: '100%', maxWidth: 450, background: 'white', borderRadius: 24, border: '1px solid #e7e2d6', padding: 32, boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <Link href="/" style={{ textDecoration: 'none', color: '#0d2410', fontWeight: 900, fontSize: 24 }}>
            BIOFLOW<span style={{ color: '#d4a843' }}>.</span>
          </Link>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 6 }}>Crie sua conta para acompanhar seus cultivos</p>
        </div>

        {erro && (
          <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', color: '#b91c1c', padding: '12px 14px', borderRadius: 12, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <ShieldAlert size={16} />
            {erro}
          </div>
        )}

        {sucesso ? (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <CheckCircle2 size={54} color="#15803d" style={{ margin: '0 auto 14px' }} />
            <h2 style={{ fontSize: 19, fontWeight: 900, color: '#0d2410', marginBottom: 8 }}>
              ✉️ E-mail de Ativação Enviado!
            </h2>
            <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, marginBottom: 20 }}>
              Sua conta foi criada com sucesso! Enviamos um e-mail de ativação para <strong>{emailCadastrado}</strong>.
            </p>

            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 12, padding: 14, fontSize: 12.5, color: '#166534', fontWeight: 700, marginBottom: 24 }}>
              {autoEntrando
                ? '✅ Conta ativada! Entrando automaticamente e voltando para o seu pagamento...'
                : '📌 Acesse sua caixa de entrada (e verifique a pasta de SPAM) e clique no link de ativação. Assim que você clicar, esta aba continuará automaticamente.'}
            </div>

            <Link 
              href={
                redirectTarget && redirectTarget !== '/dashboard'
                  ? `/login?redirect=${encodeURIComponent(redirectTarget)}`
                  : '/login'
              }
              style={{ width: '100%', background: '#15803d', color: 'white', border: 'none', borderRadius: 12, padding: '14px 0', fontSize: 13.5, fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 12px rgba(21, 128, 61, 0.2)' }}
            >
              Ir para a Tela de Login <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleCadastro} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>Nome Completo *</label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  autoComplete="name"
                  placeholder="Ex: João da Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>Endereço de E-mail *</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="email" 
                  autoComplete="email"
                  placeholder="Ex: joao@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>Celular / WhatsApp</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={14} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="tel" 
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(11) 99999-9999"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>CPF</label>
                <div style={{ position: 'relative' }}>
                  <CreditCard size={14} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="text" 
                    inputMode="numeric"
                    placeholder="000.000.000-00"
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: 12 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>Senha *</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={14} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="password" 
                    autoComplete="new-password"
                    placeholder="Mín. 6 dígitos"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                    required
                  />
                </div>
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 700, color: '#4b5563', display: 'block', marginBottom: 6 }}>Confirmar Senha *</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={14} color="#9ca3af" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                  <input 
                    type="password" 
                    autoComplete="new-password"
                    placeholder="Repita a senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 34px', borderRadius: 10, border: '1px solid #d1d5db', fontSize: 16, outline: 'none' }}
                    required
                  />
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              style={{ width: '100%', background: '#15803d', color: 'white', border: 'none', borderRadius: 12, padding: '12px 0', fontSize: 13.5, fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 12px rgba(21, 128, 61, 0.15)', marginTop: 8 }}
            >
              {loading ? <><Loader2 size={16} className="animate-spin" /> Criando conta...</> : 'Criar minha Conta'}
            </button>
          </form>
        )}

        {!sucesso && (
          <>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '18px 0' }}>
              <div style={{ position: 'absolute', width: '100%', height: '1px', background: '#e5e7eb' }} />
              <span style={{ position: 'relative', background: 'white', padding: '0 10px', fontSize: 11, color: '#9ca3af', fontWeight: 700 }}>OU CADASTRAR COM</span>
            </div>

            <button
              type="button"
              onClick={handleCadastroGoogle}
              disabled={loadingGoogle}
              style={{ width: '100%', background: 'white', border: '1px solid #d1d5db', borderRadius: 12, padding: '12px 0', fontSize: 13.5, fontWeight: 800, cursor: loadingGoogle ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#374151' }}
            >
              {loadingGoogle ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                  </svg>
                  Continuar com Google
                </>
              )}
            </button>

            <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13 }}>
              <span style={{ color: '#6b7280' }}>Já possui uma conta? </span>
              <Link
                href={
                  redirectTarget && redirectTarget !== '/dashboard'
                    ? `/login?redirect=${encodeURIComponent(redirectTarget)}`
                    : '/login'
                }
                style={{ color: '#15803d', fontWeight: 700, textDecoration: 'none' }}
              >
                Acessar Login
              </Link>
            </div>
          </>
        )}

      </div>

      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#4b5563', textDecoration: 'none', fontSize: 13, fontWeight: 700, marginTop: 20 }}>
        <ArrowLeft size={16} /> Voltar para o início
      </Link>
    </div>
  );
}

export default function CadastroPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f7f4ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 size={40} className="animate-spin" color="#15803d" /></div>}>
      <CadastroContent />
    </Suspense>
  );
}
