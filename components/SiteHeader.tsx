// components/SiteHeader.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Menu,
  X,
  User,
  ChevronDown,
  Droplets,
  Layers,
  Sparkles,
  Calculator,
  BookOpen,
  Users,
  Truck,
  Gem,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

export default function SiteHeader() {
  const [menuMobileAberto, setMenuMobileAberto] = useState(false);
  const [produtosHover, setProdutosHover] = useState(false);
  const [produtosMobileAberto, setProdutosMobileAberto] = useState(false);

  const items = useCartStore((state) => state.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
      }}
    >
      {/* 🚚 FAIXA NO TOPO: FRETE GRÁTIS EM ESTILO GRAVURA HACHURADA */}
      <div
        className="top-frete-bar"
        style={{
          backgroundColor: '#ea580c',
          backgroundImage:
            "linear-gradient(90deg, rgba(245,158,11,0.12) 0%, rgba(255,237,213,0.18) 50%, rgba(245,158,11,0.12) 100%), url('/images/bg-frete-hachurado.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#141812',
          textShadow: '0 1px 0 rgba(255,255,255,0.45)',
          minHeight: 28,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          padding: '3px 10px',
          fontWeight: 800,
          fontSize: 11,
          letterSpacing: '0.03em',
          borderBottom: '2px solid #141812',
          userSelect: 'none',
          textAlign: 'center',
        }}
      >
        <Truck size={16} className="truck-pulse" style={{ color: '#141812', flexShrink: 0 }} />
        <span>
          Acima de{' '}
          <strong
            style={{
              color: '#f6f1e4',
              background: '#141812',
              padding: '2px 7px',
              borderRadius: 4,
              fontWeight: 900,
              fontSize: 11.5,
              border: '1px solid #f6f1e4',
              whiteSpace: 'nowrap',
            }}
          >
            R$ 59,00
          </strong>{' '}
          Frete grátis (SP) / Acima de{' '}
          <strong
            style={{
              color: '#f6f1e4',
              background: '#141812',
              padding: '2px 7px',
              borderRadius: 4,
              fontWeight: 900,
              fontSize: 11.5,
              border: '1px solid #f6f1e4',
              whiteSpace: 'nowrap',
            }}
          >
            R$ 129,00
          </strong>{' '}
          Brasil TODO!
        </span>
        <Sparkles size={15} style={{ color: '#141812', flexShrink: 0 }} />
      </div>

      {/* NAVBAR PRINCIPAL - TINTA ESCURA & TRAÇO DE GRAVURA */}
      <header
        style={{
          height: 56,
          backgroundColor: '#07150a',
          backgroundImage:
            "linear-gradient(180deg, rgba(7,21,10,0.48) 0%, rgba(7,21,10,0.68) 100%), url('/images/bg-menu-hachurado.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderBottom: '2px solid #141812',
          boxShadow: '0 2px 0 rgba(20, 24, 18, 0.18)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 20px',
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* LOGO */}
          <Link
            href="/"
            style={{
              textDecoration: 'none',
              color: '#f6f1e4',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                background: '#65c928',
                border: '2px solid #f6f1e4',
                transform: 'rotate(45deg)',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: 19,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#f6f1e4',
                textShadow: '2px 2px 0 #141812',
              }}
            >
              BIOFLOW<span style={{ color: '#f59e0b' }}>.</span>
            </span>
          </Link>

          {/* NAVEGAÇÃO DESKTOP */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: 20 }} className="hidden-mobile">
            {/* DROPDOWN DE PRODUTOS */}
            <div
              style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
              onMouseEnter={() => setProdutosHover(true)}
              onMouseLeave={() => setProdutosHover(false)}
            >
              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  color: produtosHover ? '#65c928' : '#f6f1e4',
                  fontSize: 13.5,
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  padding: '8px 0',
                  transition: 'color 0.2s ease',
                }}
              >
                Produtos
                <ChevronDown
                  size={14}
                  style={{
                    transform: produtosHover ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>

              {produtosHover && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: -10,
                    width: 265,
                    background: '#f6f1e4',
                    border: '2px solid #141812',
                    borderRadius: 10,
                    boxShadow: '5px 5px 0 #141812',
                    padding: 8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    animation: 'fadeInDown 0.16s ease-out',
                  }}
                >
                  <Link
                    href="/produtos?cat=nutriente"
                    className="dropdown-item-ink"
                    onClick={() => setProdutosHover(false)}
                  >
                    <div style={{ background: '#65c928', border: '1.5px solid #141812', padding: 6, borderRadius: 6, display: 'flex' }}>
                      <Droplets size={15} color="#141812" />
                    </div>
                    <div>
                      <div style={{ color: '#141812', fontSize: 13, fontWeight: 900 }}>Nutrientes Líquidos</div>
                      <div style={{ color: '#57534e', fontSize: 10.5, fontWeight: 600 }}>Bio-Start, Bio-Green, Potassium</div>
                    </div>
                  </Link>

                  <Link
                    href="/produtos?cat=substrato"
                    className="dropdown-item-ink"
                    onClick={() => setProdutosHover(false)}
                  >
                    <div style={{ background: '#f59e0b', border: '1.5px solid #141812', padding: 6, borderRadius: 6, display: 'flex' }}>
                      <Layers size={15} color="#141812" />
                    </div>
                    <div>
                      <div style={{ color: '#141812', fontSize: 13, fontWeight: 900 }}>Substratos & Aeração</div>
                      <div style={{ color: '#57534e', fontSize: 10.5, fontWeight: 600 }}>BioMix, Coco Mix, Perlita, Chips</div>
                    </div>
                  </Link>

                  <Link
                    href="/produtos?cat=emenda"
                    className="dropdown-item-ink"
                    onClick={() => setProdutosHover(false)}
                  >
                    <div style={{ background: '#fb923c', border: '1.5px solid #141812', padding: 6, borderRadius: 6, display: 'flex' }}>
                      <Sparkles size={15} color="#141812" />
                    </div>
                    <div>
                      <div style={{ color: '#141812', fontSize: 13, fontWeight: 900 }}>Adubos Orgânicos</div>
                      <div style={{ color: '#57534e', fontSize: 10.5, fontWeight: 600 }}>Húmus, Torta de Mamona</div>
                    </div>
                  </Link>

                  <Link
                    href="/produtos?cat=mineral"
                    className="dropdown-item-ink"
                    onClick={() => setProdutosHover(false)}
                  >
                    <div style={{ background: '#d946ef', border: '1.5px solid #141812', padding: 6, borderRadius: 6, display: 'flex' }}>
                      <Gem size={15} color="#ffffff" />
                    </div>
                    <div>
                      <div style={{ color: '#141812', fontSize: 13, fontWeight: 900 }}>Insumos Minerais</div>
                      <div style={{ color: '#57534e', fontSize: 10.5, fontWeight: 600 }}>Calcários, NPKs, KCL</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/calculadora"
              style={{
                textDecoration: 'none',
                color: '#f6f1e4',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Calculator size={15} color="#65c928" />
              Calculadora
            </Link>

            <Link
              href="/blog"
              style={{
                textDecoration: 'none',
                color: '#f6f1e4',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <BookOpen size={15} color="#f59e0b" />
              Blog
            </Link>

            <Link
              href="/comunidade"
              style={{
                textDecoration: 'none',
                color: '#f6f1e4',
                fontSize: 13.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Users size={15} color="#e879f9" />
              Comunidade
            </Link>

            <Link
              href="/dashboard"
              style={{
                textDecoration: 'none',
                color: '#141812',
                fontSize: 12.5,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                background: '#f59e0b',
                padding: '5px 11px',
                borderRadius: 7,
                border: '1.5px solid #141812',
                boxShadow: '2px 2px 0 #000000',
              }}
            >
              <User size={14} />
              Minha Conta
            </Link>
          </nav>

          {/* CARRINHO E MENU MOBILE */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link
              href="/carrinho"
              style={{
                textDecoration: 'none',
                background: '#65c928',
                color: '#141812',
                padding: '6px 12px',
                borderRadius: 8,
                border: '1.5px solid #141812',
                boxShadow: '2px 2px 0 #000000',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontWeight: 900,
                fontSize: 12.5,
              }}
            >
              <ShoppingBag size={16} />
              <span>Carrinho ({totalItems})</span>
            </Link>

            <button
              onClick={() => setMenuMobileAberto(!menuMobileAberto)}
              aria-label="Abrir Menu"
              style={{
                background: '#f6f1e4',
                border: '2px solid #141812',
                borderRadius: 8,
                padding: 4,
                color: '#141812',
                cursor: 'pointer',
                display: 'none',
              }}
              className="show-mobile"
            >
              {menuMobileAberto ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* MENU MOBILE EXPANSÍVEL */}
        {menuMobileAberto && (
          <div
            style={{
              position: 'absolute',
              top: 84,
              left: 0,
              right: 0,
              background: '#f6f1e4',
              color: '#141812',
              padding: '18px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              borderBottom: '3px solid #141812',
              boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            }}
          >
            <div>
              <button
                onClick={() => setProdutosMobileAberto(!produtosMobileAberto)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#141812',
                  fontSize: 15,
                  fontWeight: 900,
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                <span>Produtos</span>
                <ChevronDown size={18} style={{ transform: produtosMobileAberto ? 'rotate(180deg)' : 'none' }} />
              </button>
              {produtosMobileAberto && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingLeft: 14, marginTop: 10 }}>
                  <Link href="/produtos?cat=nutriente" onClick={() => setMenuMobileAberto(false)} style={{ color: '#166534', textDecoration: 'none', fontSize: 13.5, fontWeight: 800 }}>
                    • Nutrientes Líquidos
                  </Link>
                  <Link href="/produtos?cat=substrato" onClick={() => setMenuMobileAberto(false)} style={{ color: '#b45309', textDecoration: 'none', fontSize: 13.5, fontWeight: 800 }}>
                    • Substratos & Aeração
                  </Link>
                  <Link href="/produtos?cat=emenda" onClick={() => setMenuMobileAberto(false)} style={{ color: '#9a3412', textDecoration: 'none', fontSize: 13.5, fontWeight: 800 }}>
                    • Adubos Orgânicos
                  </Link>
                  <Link href="/produtos?cat=mineral" onClick={() => setMenuMobileAberto(false)} style={{ color: '#86198f', textDecoration: 'none', fontSize: 13.5, fontWeight: 800 }}>
                    • Insumos Minerais
                  </Link>
                </div>
              )}
            </div>

            <Link href="/calculadora" onClick={() => setMenuMobileAberto(false)} style={{ color: '#141812', textDecoration: 'none', fontWeight: 800, fontSize: 15, display: 'flex', gap: 8, alignItems: 'center' }}>
              <Calculator size={18} color="#16a34a" /> Calculadora
            </Link>

            <Link href="/blog" onClick={() => setMenuMobileAberto(false)} style={{ color: '#141812', textDecoration: 'none', fontWeight: 800, fontSize: 15, display: 'flex', gap: 8, alignItems: 'center' }}>
              <BookOpen size={18} color="#d97706" /> Blog
            </Link>

            <Link href="/comunidade" onClick={() => setMenuMobileAberto(false)} style={{ color: '#141812', textDecoration: 'none', fontWeight: 800, fontSize: 15, display: 'flex', gap: 8, alignItems: 'center' }}>
              <Users size={18} color="#a21caf" /> Comunidade
            </Link>

            <Link href="/dashboard" onClick={() => setMenuMobileAberto(false)} style={{ color: '#141812', textDecoration: 'none', fontWeight: 900, fontSize: 15, display: 'flex', gap: 8, alignItems: 'center', background: '#f59e0b', padding: '8px 12px', borderRadius: 8, border: '2px solid #141812' }}>
              <User size={18} /> Minha Conta / Pedidos
            </Link>
          </div>
        )}
      </header>

      <style>{`
        .truck-pulse {
          animation: truckMove 1.8s ease-in-out infinite alternate;
        }
        @keyframes truckMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(4px); }
        }
        .dropdown-item-ink {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border-radius: 8px;
          text-decoration: none;
          border: 1.5px solid transparent;
          transition: all 0.15s ease;
        }
        .dropdown-item-ink:hover {
          background: #efe8d6;
          border-color: #141812;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 860px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .top-frete-bar {
            font-size: 10.5px !important;
            min-height: 28px !important;
            height: auto !important;
            padding: 3px 8px !important;
            line-height: 1.35 !important;
          }
        }
      `}</style>
    </div>
  );
}
