// app/produto/[id]/ProductDetailClient.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Leaf,
  Minus,
  Plus,
  Zap,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import type { Product, ProductVariant } from '@/lib/products';
import { trackEvent } from '@/lib/analytics';

const fmt = (v: number) => `R$ ${Number(v || 0).toFixed(2).replace('.', ',')}`;
const splitPrice = (v: number) => {
  const [inteiro, centavos] = Number(v || 0).toFixed(2).split('.');
  return { inteiro, centavos };
};

export default function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart } = useCartStore();
  const viewedRef = useRef(false);

  useEffect(() => {
    if (viewedRef.current) return;
    viewedRef.current = true;
    try {
      trackEvent('PRODUCT_CLICK', {
        productId: String(product.id),
        productName: product.nome,
      });
    } catch {}
  }, [product.id, product.nome]);

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(() => {
    const disponiveis = product.variants?.filter((v) => v.stock > 0);
    return disponiveis && disponiveis.length > 0
      ? disponiveis[0]
      : product.variants?.[0];
  });

  const [quantity, setQuantity] = useState(1);
  const [adicionado, setAdicionado] = useState(false);
  const [imgErro, setImgErro] = useState(false);

  const precoAtual = selectedVariant ? selectedVariant.price : product.preco;
  const precoOriginalAtual = selectedVariant
    ? selectedVariant.originalPrice
    : product.precoOriginal;
  const emEstoque = selectedVariant
    ? selectedVariant.stock > 0
    : product.emEstoque;
  const desconto =
    precoOriginalAtual > precoAtual
      ? Math.round((1 - precoAtual / precoOriginalAtual) * 100)
      : 0;
  const economia = precoOriginalAtual > precoAtual ? precoOriginalAtual - precoAtual : 0;
  const precoParts = splitPrice(precoAtual);

  const adicionarItem = () => {
    if (!emEstoque) return false;

    try {
      trackEvent('ADD_TO_CART', {
        productId: String(product.id),
        productName: `${product.nome} ${selectedVariant?.size ? `(${selectedVariant.size})` : ''}`.trim(),
      });
    } catch {}

    addToCart({
      id: `${product.id}-${selectedVariant?.id || selectedVariant?.size || 'default'}`,
      productId: product.id,
      variantId: selectedVariant?.id,
      name: product.nome,
      size: selectedVariant?.size || product.subtitulo || 'Padrão',
      price: precoAtual,
      originalPrice: precoOriginalAtual,
      quantity,
      weight: selectedVariant?.weight || 1000,
      dimensions: selectedVariant?.dimensions,
      image: product.imagens?.[0] || '',
    });

    return true;
  };

  const handleAdd = () => {
    if (!adicionarItem()) return;
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1800);
  };

  const handleComprarAgora = () => {
    if (!adicionarItem()) return;
    router.push('/carrinho');
  };

  return (
    <>
      <style>{`
        .pdp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          gap: 28px;
          align-items: start;
        }
        .pdp-img-wrap {
          aspect-ratio: 1 / 1;
          background: #faf6ec;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .pdp-sticky-bar {
          display: none;
        }
        @media (max-width: 767px) {
          .pdp-grid {
            gap: 16px;
            padding-bottom: 78px;
          }
          .pdp-img-wrap {
            aspect-ratio: 4 / 3;
            max-height: 310px;
          }
          .pdp-sticky-bar {
            display: flex;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 950;
            background: #fffdf7;
            border-top: 2px solid #141812;
            padding: 10px 14px;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.1);
          }
        }
      `}</style>
      <div className="pdp-grid">
      {/* COLUNA ESQUERDA: IMAGEM DO PRODUTO */}
      <div
        style={{
          background: '#fffdf7',
          border: '1.5px solid #141812',
          borderRadius: 12,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div className="pdp-img-wrap">
          {!imgErro && product.imagens?.[0] ? (
            <img
              src={product.imagens[0]}
              alt={product.nome}
              onError={() => setImgErro(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          ) : (
            <div style={{ textAlign: 'center', padding: 32 }}>
              <Leaf size={48} color="#15803d" style={{ margin: '0 auto 8px' }} />
              <p style={{ fontSize: 13, fontWeight: 800, color: '#141812', margin: 0 }}>
                {product.nome}
              </p>
            </div>
          )}
        </div>

        {product.fase && (
          <span
            style={{
              position: 'absolute',
              top: 12,
              left: 12,
              background: product.acento || '#65c928',
              color: '#141812',
              fontSize: 11,
              fontWeight: 900,
              textTransform: 'uppercase',
              padding: '4px 10px',
              borderRadius: 7,
              border: '1.5px solid #141812',
              boxShadow: '2px 2px 0 #141812',
            }}
          >
            {product.fase}
          </span>
        )}

        {desconto > 0 && emEstoque && (
          <span
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              background: '#d946ef',
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 900,
              padding: '4px 10px',
              borderRadius: 7,
              border: '1.5px solid #141812',
              boxShadow: '2px 2px 0 #141812',
            }}
          >
            -{desconto}%
          </span>
        )}
      </div>

      {/* COLUNA DIREITA: INFORMAÇÕES E COMPRA */}
      <div
        style={{
          background: '#fffdf7',
          border: '1.5px solid #141812',
          borderRadius: 12,
          padding: 20,
        }}
      >
        <div style={{ marginBottom: 14 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 900,
              textTransform: 'uppercase',
              color: '#15803d',
              letterSpacing: '0.06em',
            }}
          >
            BIOFLOW Orgânicos • {emEstoque ? 'Em Estoque' : 'Esgotado'}
          </span>
          <h1
            style={{
              fontSize: 'clamp(22px, 2.6vw, 28px)',
              fontWeight: 800,
              color: '#141812',
              margin: '6px 0 10px',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            {product.nome}
          </h1>
          <p
            style={{
              fontSize: 16,
              color: '#292524',
              lineHeight: 1.6,
              margin: 0,
              fontWeight: 400,
              maxWidth: 540,
            }}
          >
            {product.descricao || product.description}
          </p>
        </div>

        {/* SELETOR DE TAMANHOS / VARIAÇÕES */}
        {product.variants && product.variants.length > 0 && (
          <div style={{ margin: '20px 0' }}>
            <span
              style={{
                display: 'block',
                fontSize: 11.5,
                fontWeight: 900,
                color: '#141812',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              Selecione a embalagem:
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {product.variants.map((v) => {
                const ativo = selectedVariant?.id === v.id || selectedVariant?.size === v.size;
                const semEstoque = v.stock <= 0;
                return (
                  <button
                    key={v.id || v.size}
                    type="button"
                    disabled={semEstoque}
                    onClick={() => {
                      setSelectedVariant(v);
                      setQuantity(1);
                    }}
                    style={{
                      minHeight: 44,
                      padding: '10px 16px',
                      borderRadius: 8,
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: semEstoque ? 'not-allowed' : 'pointer',
                      border: '1.5px solid #141812',
                      boxShadow: ativo ? '2px 2px 0 #141812' : 'none',
                      background: ativo ? '#65c928' : semEstoque ? '#e7e5e4' : '#faf6ec',
                      color: semEstoque ? '#78716c' : '#141812',
                      textDecoration: semEstoque ? 'line-through' : 'none',
                    }}
                  >
                    {v.size}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PREÇO */}
        <div
          style={{
            background: '#f6f1e4',
            border: '1.5px solid rgba(20, 24, 18, 0.25)',
            borderRadius: 10,
            padding: '14px 16px',
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
            <span
              style={{
                background: '#dcfce7',
                color: '#166534',
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: 6,
                border: '1px solid #86efac',
              }}
            >
              Preço Direto de Fábrica • Sem taxa de marketplace
            </span>
            {economia > 0 && (
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#15803d' }}>
                Economize {fmt(economia)}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 900, color: '#15803d', lineHeight: 1 }}>
              <span style={{ fontSize: 16, fontWeight: 800, marginRight: 3 }}>R$</span>
              <span style={{ fontSize: 30 }}>{precoParts.inteiro}</span>
              <span style={{ fontSize: 18, fontWeight: 800 }}>,{precoParts.centavos}</span>
            </span>
            {desconto > 0 && (
              <span
                style={{
                  fontSize: 14,
                  color: '#78716c',
                  textDecoration: 'line-through',
                  fontWeight: 700,
                }}
              >
                {fmt(precoOriginalAtual)}
              </span>
            )}
          </div>
          <p style={{ fontSize: 12.5, color: '#44403c', margin: '6px 0 0', fontWeight: 600 }}>
            Embalagem {selectedVariant?.size || 'Padrão'} • Frete grátis (até R$ 25): SP R$ 59,90 | Brasil R$ 129,00
          </p>
        </div>

        {/* QUANTIDADE + BOTÕES DE COMPRA */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              border: '2px solid #141812',
              borderRadius: 9,
              background: '#ffffff',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              style={{
                padding: '10px 12px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: '#141812',
              }}
              aria-label="Diminuir quantidade"
            >
              <Minus size={15} />
            </button>
            <span style={{ padding: '0 12px', fontWeight: 900, fontSize: 14 }}>
              {quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                setQuantity((q) =>
                  selectedVariant?.stock ? Math.min(selectedVariant.stock, q + 1) : q + 1
                )
              }
              style={{
                padding: '10px 12px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                color: '#141812',
              }}
              aria-label="Aumentar quantidade"
            >
              <Plus size={15} />
            </button>
          </div>

          <button
            type="button"
            disabled={!emEstoque}
            onClick={handleAdd}
            style={{
              flex: 1,
              minWidth: 160,
              padding: '12px 18px',
              borderRadius: 9,
              minHeight: 46,
              border: '1.5px solid #141812',
              boxShadow: '3px 3px 0 #141812',
              background: !emEstoque ? '#d6d3d1' : adicionado ? '#65c928' : '#f59e0b',
              color: '#141812',
              fontWeight: 800,
              fontSize: 15,
              cursor: emEstoque ? 'pointer' : 'not-allowed',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {!emEstoque ? (
              'Produto Esgotado'
            ) : adicionado ? (
              <>
                <Check size={17} /> Adicionado ao Carrinho!
              </>
            ) : (
              <>
                <ShoppingCart size={17} /> Adicionar ao Carrinho
              </>
            )}
          </button>

          {emEstoque && (
            <button
              type="button"
              onClick={handleComprarAgora}
              style={{
                flex: 1,
                minWidth: 150,
                padding: '12px 18px',
                borderRadius: 9,
                minHeight: 46,
                border: '1.5px solid #141812',
                boxShadow: '3px 3px 0 #141812',
                background: '#15803d',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: 15,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              <Zap size={16} /> Comprar Agora
            </button>
          )}
        </div>

        {/* DIFERENCIAIS DO PRODUTO */}
        {product.features && product.features.length > 0 && (
          <div style={{ borderTop: '1.5px dashed #141812', paddingTop: 14, marginBottom: 14 }}>
            <h2
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                textTransform: 'uppercase',
                color: '#141812',
                margin: '0 0 8px',
              }}
            >
              Destaques Técnicos
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {product.features.map((feat, idx) => (
                <li
                  key={idx}
                  style={{
                    fontSize: 15,
                    color: '#292524',
                    fontWeight: 400,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Check size={15} color="#15803d" /> {feat}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* SELOS DE CONFIANÇA */}
        <div
          style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            fontSize: 11.5,
            fontWeight: 800,
            color: '#141812',
            borderTop: '1.5px dashed #141812',
            paddingTop: 12,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <ShieldCheck size={14} color="#15803d" /> Compra Segura Mercado Pago
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Truck size={14} color="#15803d" /> Envio para todo Brasil
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <CreditCard size={14} color="#15803d" /> Pix ou Cartão • Troca fácil 7 dias
          </span>
        </div>
      </div>
      </div>

      {/* BARRA FIXA MOBILE (STICKY CTA) */}
      <div className="pdp-sticky-bar">
        <div style={{ minWidth: 0 }}>
          <span style={{ display: 'block', fontSize: 11, color: '#57534e', fontWeight: 700 }}>
            {selectedVariant?.size || 'Padrão'}
          </span>
          <span style={{ fontSize: 18, fontWeight: 900, color: '#15803d', lineHeight: 1.1 }}>
            {fmt(precoAtual)}
          </span>
        </div>
        <button
          type="button"
          disabled={!emEstoque}
          onClick={handleComprarAgora}
          style={{
            flex: 1,
            maxWidth: 230,
            minHeight: 44,
            padding: '10px 16px',
            borderRadius: 9,
            border: '1.5px solid #141812',
            boxShadow: '2px 2px 0 #141812',
            background: emEstoque ? '#15803d' : '#d6d3d1',
            color: emEstoque ? '#ffffff' : '#57534e',
            fontWeight: 800,
            fontSize: 14.5,
            cursor: emEstoque ? 'pointer' : 'not-allowed',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <Zap size={16} /> {emEstoque ? 'Comprar Agora' : 'Esgotado'}
        </button>
      </div>
    </>
  );
}
