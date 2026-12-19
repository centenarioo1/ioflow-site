'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const STORAGE_KEY = 'bioflow_promo_20_ganha_5_dia';
const COUPON_CODE = 'PRESENTEORGANICO20';

function getDataHojeLocal(): string {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export default function PromoPopup() {
  const pathname = usePathname();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;

    const hoje = getDataHojeLocal();
    try {
      const ultimaExibicao = window.localStorage.getItem(STORAGE_KEY);
      if (ultimaExibicao === hoje) return;
    } catch {
      // Ignora erro de acesso ao localStorage em modo privado restrito
    }

    const timer = window.setTimeout(() => {
      setAberto(true);
      try {
        window.localStorage.setItem(STORAGE_KEY, hoje);
      } catch {
        // Ignora erro de escrita no localStorage
      }
    }, 600);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!aberto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [aberto]);

  const handleCupomClick = () => {
    try {
      window.navigator?.clipboard?.writeText(COUPON_CODE);
    } catch {
      // Ignora caso clipboard não esteja disponível
    }
    setAberto(false);
  };

  if (!aberto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Promoção BioFlow: Compre 20L ou 20Kg e ganhe +5 do mesmo produto"
      onClick={() => setAberto(false)}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(13, 36, 16, 0.72)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 300,
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#f6f1e4',
          border: '2px solid #141812',
          borderRadius: 12,
          overflow: 'hidden',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.45)',
        }}
      >
        <button
          type="button"
          onClick={() => setAberto(false)}
          aria-label="Fechar janela promocional"
          style={{
            position: 'absolute',
            top: 6,
            right: 6,
            zIndex: 2,
            width: 24,
            height: 24,
            borderRadius: '50%',
            backgroundColor: '#141812',
            color: '#f6f1e4',
            border: '1.5px solid #d4a843',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={13} />
        </button>

        <Link
          href="/produtos"
          onClick={() => setAberto(false)}
          style={{
            display: 'block',
            backgroundColor: '#f6f1e4',
            overflow: 'hidden',
          }}
        >
          <img
            src="/images/popup-promo-20-ganha-5.png"
            alt="Promoção de Natal BioFlow: Compre 20L ou 20Kg e Ganhe +5 do mesmo produto"
            style={{
              width: '100%',
              height: 'auto',
              maxHeight: '45vh',
              display: 'block',
              objectFit: 'contain',
            }}
          />
        </Link>

        <div
          style={{
            padding: '8px 10px',
            backgroundColor: '#141812',
            borderTop: '2px solid #d4a843',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
            flexShrink: 0,
          }}
        >
          <Link
            href="/produtos"
            onClick={handleCupomClick}
            title="Copiar cupom e ver produtos"
            style={{
              flex: 1,
              textAlign: 'center',
              backgroundColor: '#22c55e',
              color: '#0d2410',
              fontWeight: 900,
              fontSize: 10,
              padding: '7px 8px',
              borderRadius: 6,
              textDecoration: 'none',
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            Use o cupom : PRESENTEORGANICO20
          </Link>

          <button
            type="button"
            onClick={() => setAberto(false)}
            style={{
              backgroundColor: 'transparent',
              color: '#f6f1e4',
              border: '1px solid rgba(246, 241, 228, 0.35)',
              fontWeight: 700,
              fontSize: 10,
              padding: '7px 8px',
              borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
