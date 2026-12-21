// app/ativar-conta/page.tsx
'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, CheckCircle2, ShieldAlert, Mail, ArrowLeft, ArrowRight } from 'lucide-react';

function AtivarContaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const email = searchParams.get('email');
  const redirectParam = searchParams.get('redirect');

  const [loading, setLoading] = useState(true);
  const [hasPendingCheckout, setHasPendingCheckout] = useState(false);
  const [sucesso, setSucesso] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [reenviando, setReenviando] = useState(false);
  const [reenviadoMsg, setReenviadoMsg] = useState('');
  const [outraAbaAtiva, setOutraAbaAtiva] = useState(false);

  useEffect(() => {
    try {
      setHasPendingCheckout(Boolean(localStorage.getItem('bioflow_pending_checkout')));
    } catch {}
  }, []);

  useEffect(() => {
    if (!sucesso) return;

    let abaRespondeu = false;
    let bc: BroadcastChannel | null = null;

    try {
      localStorage.setItem(
        'bioflow_account_activated',
        JSON.stringify({ email: email || '', ts: Date.now() })
      );
    } catch {}

    try {
      if (typeof BroadcastChannel !== 'undefined') {
        bc = new BroadcastChannel('bioflow_auth');
        bc.onmessage = (ev) => {
          if (ev.data?.type === 'TAB_WAITING') {
            abaRespondeu = true;
            setOutraAbaAtiva(true);
            try {
              window.close();
            } catch {}
          }
        };
        bc.postMessage({ type: 'ACCOUNT_ACTIVATED', email: email || '' });
      }
    } catch {}

    const timer = setTimeout(() => {
      if (abaRespondeu) return;
      if (!hasPendingCheckout && !redirectParam) return;

      const target = hasPendingCheckout
        ? '/login?redirect=' + encodeURIComponent('/carrinho?checkout=auto')
        : '/login?redirect=' + encodeURIComponent(redirectParam || '/dashboard');
      router.push(target);
    }, 1200);

    return () => {
      clearTimeout(timer);
      try {
        bc?.close();
      } catch {}
    };
  }, [sucesso, email, hasPendingCheckout, redirectParam, router]);

  useEffect(() => {
    if (!token && !email) {
      setLoading(false);
      setErro('Link de ativação inválido. Por favor, verifique o e-mail recebido.');
      return;
    }

    const ativar = async () => {
      try {
        const query = new URLSearchParams();
        if (token) query.set('token', token);
        if (email) query.set('email', email);

        const res = await fetch(`/api/auth/verify-email?${query.toString()}`);
        const data = await res.json();

        if (res.ok && data.success) {
          setSucesso(true);
          setMensagem(data.message || 'Sua conta foi ativada com sucesso!');
        } else {
          setErro(data.error || 'Não foi possível ativar sua conta. O link pode ter expirado.');
        }
      } catch (err: any) {
        setErro('Erro de conexão ao ativar conta. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };

    ativar();
  }, [token, email]);

  const handleReenviar = async () => {
    if (!email) {
      router.push('/login');
      return;
    }

    setReenviando(true);
    setReenviadoMsg('');
    try {
      const res = await fetch('/api/auth/resend-activation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setReenviadoMsg(data.message || 'Novo e-mail de ativação enviado!');
      } else {
        setErro(data.error || 'Erro ao reenviar e-mail.');
      }
    } catch {
      setErro('Erro ao reenviar e-mail de ativação.');
    } finally {
      setReenviando(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7f4ee', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ width: '100%', maxWidth: 460, background: 'white', borderRadius: 24, border: '1px solid #e7e2d6', padding: 36, boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)', textAlign: 'center' }}>
        
        <div style={{ marginBottom: 24 }}>
          <Link href="/" style={{ textDecoration: 'none', color: '#0d2410', fontWeight: 900, fontSize: 26 }}>
            BIOFLOW<span style={{ color: '#d4a843' }}>.</span>
          </Link>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>Nutrição Organomineral & Sustentabilidade</p>
        </div>

        {loading ? (
          <div style={{ padding: '30px 0' }}>
            <Loader2 size={42} className="animate-spin" color="#15803d" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontSize: 18, fontWeight: 800, color: '#111827', margin: 0 }}>Ativando sua conta...</h2>
            <p style={{ fontSize: 13, color: '#6b7280', marginTop: 6 }}>Estamos validando seu cadastro no sistema.</p>
          </div>
        ) : sucesso ? (
          <div>
            <CheckCircle2 size={56} color="#15803d" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontSize: 20, fontWeight: 900, color: '#0d2410', marginBottom: 8 }}>🎉 Conta Ativada com Sucesso!</h2>
            <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, marginBottom: 20 }}>
              {mensagem}
            </p>

            {outraAbaAtiva ? (
              <p style={{ fontSize: 12.5, color: '#15803d', fontWeight: 700, marginBottom: 14 }}>
                Sua aba original já está avançando para o pagamento! Você pode fechar esta aba.
              </p>
            ) : (
              (hasPendingCheckout || redirectParam) && (
                <p style={{ fontSize: 12.5, color: '#15803d', fontWeight: 700, marginBottom: 14 }}>
                  Redirecionando para o login para concluir sua compra...
                </p>
              )
            )}

            <Link
              href={
                hasPendingCheckout
                  ? '/login?redirect=' + encodeURIComponent('/carrinho?checkout=auto')
                  : redirectParam
                    ? '/login?redirect=' + encodeURIComponent(redirectParam)
                    : '/login'
              }
              style={{ background: '#15803d', color: 'white', border: 'none', borderRadius: 12, padding: '14px 0', fontSize: 14, fontWeight: 800, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 12px rgba(21, 128, 61, 0.2)' }}
            >
              {hasPendingCheckout ? 'Entrar e Concluir Pagamento' : 'Ir para o Login'} <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div>
            <ShieldAlert size={52} color="#dc2626" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ fontSize: 19, fontWeight: 900, color: '#991b1b', marginBottom: 8 }}>Não foi possível ativar</h2>
            <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, marginBottom: 20 }}>
              {erro}
            </p>

            {reenviadoMsg && (
              <div style={{ background: '#dcfce7', border: '1px solid #86efac', color: '#166534', padding: '10px 14px', borderRadius: 10, fontSize: 12.5, fontWeight: 700, marginBottom: 16 }}>
                {reenviadoMsg}
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {email && (
                <button
                  type="button"
                  onClick={handleReenviar}
                  disabled={reenviando}
                  style={{ width: '100%', background: '#0d2410', color: 'white', border: 'none', borderRadius: 12, padding: '12px 0', fontSize: 13, fontWeight: 800, cursor: reenviando ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                >
                  {reenviando ? <Loader2 size={16} className="animate-spin" /> : <Mail size={16} />}
                  {reenviando ? 'Reenviando...' : 'Reenviar E-mail de Ativação'}
                </button>
              )}

              <Link href="/login" style={{ color: '#15803d', fontSize: 13, fontWeight: 800, textDecoration: 'none', marginTop: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <ArrowLeft size={14} /> Voltar para a página de Login
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function AtivarContaPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f7f4ee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Loader2 size={40} className="animate-spin" color="#15803d" /></div>}>
      <AtivarContaContent />
    </Suspense>
  );
}
