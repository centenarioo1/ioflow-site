'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';

const STORAGE_KEY = 'bioflow_promo_20_ganha_5_dia';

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
          maxWidth: 440,
          backgroundColor: '#f6f1e4',
          border: '2px solid #141812',
          borderRadius: 18,
          overflow: 'hidden',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        }}
      >
        <button
          type="button"
          onClick={() => setAberto(false)}
          aria-label="Fechar janela promocional"
          style={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 2,
            width: 34,
            height: 34,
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
          <X size={18} />
        </button>

        <Link
          href="/produtos"
          onClick={() => setAberto(false)}
          style={{ display: 'block', lineHeight: 0 }}
        >
          <img
            src="/images/popup-promo-20-ganha-5.png"
            alt="Promoção BioFlow: Compre 20L ou 20Kg e ganhe +5 do mesmo produto"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'cover',
            }}
          />
        </Link>

        <div
          style={{
            padding: '12px 16px 14px',
            backgroundColor: '#141812',
            borderTop: '2px solid #d4a843',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <Link
            href="/produtos"
            onClick={() => setAberto(false)}
            style={{
              flex: 1,
              textAlign: 'center',
              backgroundColor: '#22c55e',
              color: '#0d2410',
              fontWeight: 900,
              fontSize: 13.5,
              padding: '10px 14px',
              borderRadius: 8,
              textDecoration: 'none',
              letterSpacing: '0.02em',
            }}
          >
            VER PRODUTOS 20L / 20KG →
          </Link>

          <button
            type="button"
            onClick={() => setAberto(false)}
            style={{
              backgroundColor: 'transparent',
              color: '#f6f1e4',
              border: '1px solid rgba(246, 241, 228, 0.35)',
              fontWeight: 700,
              fontSize: 12.5,
              padding: '10px 12px',
              borderRadius: 8,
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
