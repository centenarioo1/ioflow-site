// components/SiteFooter.tsx
'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export default function SiteFooter() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (document.getElementById('gcr-badge-script')) return;

    (window as any).renderBadge = function () {
      if (document.getElementById('gcr-rating-badge-container')) return;
      const ratingBadgeContainer = document.createElement('div');
      ratingBadgeContainer.id = 'gcr-rating-badge-container';
      document.body.appendChild(ratingBadgeContainer);
      if ((window as any).gapi?.load) {
        (window as any).gapi.load('ratingbadge', function () {
          (window as any).gapi.ratingbadge.render(ratingBadgeContainer, {
            merchant_id: 5903657776,
            position: 'BOTTOM_LEFT',
          });
        });
      }
    };

    const script = document.createElement('script');
    script.id = 'gcr-badge-script';
    script.src = 'https://apis.google.com/js/platform.js?onload=renderBadge';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);
  return (
    <footer
      style={{
        backgroundColor: '#050e06',
        backgroundImage:
          "linear-gradient(180deg, rgba(5,14,6,0.62) 0%, rgba(5,14,6,0.48) 55%, rgba(5,14,6,0.72) 100%), url('/images/bg-rodape-hachurado.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center bottom',
        color: 'rgba(246,241,228,0.85)',
        borderTop: '3px solid #141812',
        fontSize: 13,
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '52px 20px 34px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 32,
            marginBottom: 38,
          }}
        >
          {/* COLUNA 1: SOBRE A MARCA */}
          <div>
            <Link href="/" style={{ textDecoration: 'none', color: '#fff', display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  background: '#65c928',
                  border: '1.5px solid #f6f1e4',
                  display: 'inline-block',
                }}
              />
              <span style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-0.03em', color: '#86efac' }}>
                BIOFLOW<span style={{ color: '#f59e0b' }}>.</span>
              </span>
            </Link>
            <p style={{ fontSize: 12.5, color: 'rgba(246,241,228,0.78)', lineHeight: 1.6, margin: '0 0 16px' }}>
              Nutrição organomineral de precisão e biologia ativa para horticultura intensiva, solo vivo e hidroponia.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#f59e0b',
                  background: 'rgba(20,24,18,0.75)',
                  border: '1.5px solid rgba(245,158,11,0.45)',
                  padding: 8,
                  borderRadius: 8,
                  display: 'flex',
                }}
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#f59e0b',
                  background: 'rgba(20,24,18,0.75)',
                  border: '1.5px solid rgba(245,158,11,0.45)',
                  padding: 8,
                  borderRadius: 8,
                  display: 'flex',
                }}
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* COLUNA 2: NAVEGAÇÃO RÁPIDA */}
          <div>
            <h4
              style={{
                color: '#f59e0b',
                fontSize: 13,
                fontWeight: 900,
                marginBottom: 14,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Navegação
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li>
                <Link href="/produtos" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Catálogo de Produtos
                </Link>
              </li>
              <li>
                <Link href="/calculadora" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Calculadora Nutricional
                </Link>
              </li>
              <li>
                <Link href="/blog" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Blog &amp; Enciclopédia
                </Link>
              </li>
              <li>
                <Link href="/comunidade" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Fórum da Comunidade
                </Link>
              </li>
              <li>
                <Link href="/sobre" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Sobre a BIOFLOW
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUNA 3: INSTITUCIONAL & SUPORTE */}
          <div>
            <h4
              style={{
                color: '#f59e0b',
                fontSize: 13,
                fontWeight: 900,
                marginBottom: 14,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Atendimento &amp; Políticas
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <li>
                <Link href="/contato" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Fale Conosco
                </Link>
              </li>
              <li>
                <Link href="/politica-frete" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Política de Frete e Entrega
                </Link>
              </li>
              <li>
                <Link href="/politica-troca" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Trocas e Devoluções
                </Link>
              </li>
              <li>
                <Link href="/politica-privacidade" style={{ color: 'rgba(246,241,228,0.85)', textDecoration: 'none', fontWeight: 600 }}>
                  Privacidade e Segurança (LGPD)
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUNA 4: CONTATO DIRETO */}
          <div>
            <h4
              style={{
                color: '#f59e0b',
                fontSize: 13,
                fontWeight: 900,
                marginBottom: 14,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Contato
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#f59e0b" />
                <a href="mailto:vendas@biofloworganicos.com.br" style={{ color: 'inherit', textDecoration: 'none' }}>vendas@biofloworganicos.com.br</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={15} color="#f59e0b" />
                <span>Envios para todo o Brasil</span>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 4,
                  background: 'rgba(20,24,18,0.75)',
                  border: '1.5px solid #65c928',
                  padding: '6px 10px',
                  borderRadius: 8,
                }}
              >
                <ShieldCheck size={15} color="#86efac" />
                <span style={{ color: '#86efac', fontWeight: 800, fontSize: 12 }}>
                  Pagamento Seguro via Mercado Pago
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DIREITOS AUTORAIS */}
        <div
          style={{
            borderTop: '1px solid rgba(246,241,228,0.14)',
            paddingTop: 18,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            fontSize: 11.5,
            color: 'rgba(246,241,228,0.58)',
          }}
        >
          <p style={{ margin: 0 }}>
            © {new Date().getFullYear()} BIOFLOW® Nutrição Organomineral. Todos os direitos reservados.
          </p>
          <p style={{ margin: 0 }}>Desenvolvido para alta performance no cultivo.</p>
        </div>
      </div>
    </footer>
  );
}
