// app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShoppingCart,
  Droplets,
  Leaf,
  ChevronRight,
  ChevronDown,
  ImageIcon,
  Check,
  ShieldCheck,
  Truck,
  CreditCard,
  Sparkles,
  Star,
  ArrowRight,
  ZoomIn,
  X,
  UserCheck,
  Gem,
} from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TrustBar from '@/components/TrustBar';
import WhatsAppButton from '@/components/WhatsAppButton';
import { products as produtos, type Product } from '@/lib/products';
import { trackEvent } from '@/lib/analytics';

const faqItems = [
  {
    pergunta: 'Os produtos funcionam em hidroponia?',
    resposta:
      'Sim. Todos os nutrientes BIOFLOW são 100% solúveis e compatíveis com sistemas hidropônicos e semi-hidropônicos. Para resultado sensorial superior, recomendamos 10% de Bio-Humus no meio inerte (perlita ou fibra de coco).',
  },
  {
    pergunta: 'O que é a tecnologia Organomineral?',
    resposta:
      'É a união de microbiologia viva ativa com minerais de alta biodisponibilidade. Une o vigor e velocidade do cultivo mineral com o perfume, vivacidade das flores, sabor dos frutos e saúde do solo 100% orgânico.',
  },
  {
    pergunta: 'Posso utilizar em cultivos orgânicos certificados?',
    resposta:
      'Sim. Nossas formulações priorizam fontes limpas, sem resíduos químicos sintéticos agressivos, preservando a vida do solo.',
  },
  {
    pergunta: 'Por onde começar se eu for cultivador iniciante?',
    resposta:
      'A combinação de Bio-Mix (ou Coco Mix) com Bio-Start para enraizamento imediato entrega vigor visível nos primeiros 14 dias.',
  },
  {
    pergunta: 'Qual a diferença entre o BioMix e o Coco Mix?',
    resposta:
      'BioMix (Turfa + Perlita + Casca de Arroz) retém mais umidade com ótima aeração. Coco Mix (Fibra de Coco + Perlita) é 100% inerte para controle total de fertirrigação.',
  },
];

function ImagemProduto({ src, alt, categoria }: { src: string; alt: string; categoria?: string }) {
  const [erro, setErro] = useState(false);
  const isNutriente = categoria === 'nutriente';

  if (erro || !src) {
    return (
      <div
        className="hatch-subtle"
        style={{
          width: '100%',
          height: isNutriente ? 185 : 160,
          backgroundColor: '#efe8d6',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          color: '#57534e',
        }}
      >
        <ImageIcon size={24} />
        <span style={{ fontSize: 10, fontWeight: 900, letterSpacing: '0.06em' }}>BIOFLOW LABS</span>
      </div>
    );
  }

  if (isNutriente) {
    return (
      <div
        className="hatch-subtle"
        style={{
          position: 'relative',
          width: '100%',
          height: 185,
          backgroundColor: '#faf6ec',
          padding: '10px',
          overflow: 'hidden',
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
          onError={() => setErro(true)}
          style={{
            objectFit: 'contain',
            padding: '10px',
            filter: 'drop-shadow(3px 3px 0px rgba(20,24,18,0.18))',
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: 160, overflow: 'hidden', background: '#e7dfd0' }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
        onError={() => setErro(true)}
        style={{ objectFit: 'cover' }}
      />
    </div>
  );
}

function PrintReview({
  src,
  index,
  autor,
  tag,
  depoimento,
  onImageClick,
}: {
  src: string;
  index: number;
  autor: string;
  tag: string;
  depoimento: string;
  onImageClick: (src: string) => void;
}) {
  const [erro, setErro] = useState(false);

  if (erro) {
    return (
      <div
        style={{
          borderRadius: 12,
          padding: '16px 18px',
          background: '#f6f1e4',
          border: '2px solid #141812',
          boxShadow: '4px 4px 0 #141812',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: 140,
        }}
      >
        <div>
          <div style={{ display: 'flex', gap: 3, marginBottom: 8 }}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={13} fill="#f59e0b" color="#141812" strokeWidth={1.5} />
            ))}
          </div>
          <p style={{ fontSize: 12.5, color: '#141812', lineHeight: 1.5, fontStyle: 'italic', margin: 0, fontWeight: 600 }}>
            &quot;{depoimento}&quot;
          </p>
        </div>
        <div
          style={{
            marginTop: 12,
            borderTop: '1.5px dashed #141812',
            paddingTop: 8,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <strong style={{ fontSize: 11.5, color: '#141812', fontWeight: 900 }}>{autor}</strong>
          <span
            style={{
              fontSize: 10,
              background: '#65c928',
              color: '#141812',
              padding: '2px 7px',
              borderRadius: 4,
              border: '1.5px solid #141812',
              fontWeight: 900,
            }}
          >
            {tag}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onImageClick(src)}
      className="review-card-item"
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        border: '2px solid #141812',
        boxShadow: '4px 4px 0 #141812',
        background: '#f6f1e4',
        cursor: 'pointer',
        position: 'relative',
      }}
      title="Clique para visualizar em tela cheia"
    >
      <img
        src={src}
        alt={`Avaliação ${index} - ${autor}`}
        loading="lazy"
        decoding="async"
        onError={() => setErro(true)}
        style={{ width: '100%', display: 'block', objectFit: 'cover', transition: 'transform 0.25s ease' }}
      />
      <div className="review-overlay">
        <ZoomIn size={18} color="#ffffff" />
        <span>Ampliar</span>
      </div>
    </div>
  );
}

/** Divisória em estilo terra fértil / solo vivo hachurado (substitui linhas coloridas) */
function HatchDivider({ accent: _accent }: { accent?: string }) {
  const soilSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="22" viewBox="0 0 160 22">
      <rect width="160" height="22" fill="#4d2f18"/>
      <path d="M0 13 Q40 10 80 13 T160 12 L160 22 L0 22 Z" fill="#3a2210"/>
      <path d="M-8 22 L12 0 M8 22 L28 0 M24 22 L44 0 M40 22 L60 0 M56 22 L76 0 M72 22 L92 0 M88 22 L108 0 M104 22 L124 0 M120 22 L140 0 M136 22 L156 0 M152 22 L172 0" stroke="#241409" stroke-width="1.4" opacity="0.75"/>
      <path d="M4 0 L20 22 M28 0 L44 22 M52 0 L68 22 M76 0 L92 22 M100 0 L116 22 M124 0 L140 22 M148 0 L164 22" stroke="#6e4626" stroke-width="1" opacity="0.5"/>
      <ellipse cx="18" cy="8" rx="7" ry="3.2" fill="#684122" stroke="#141812" stroke-width="1"/>
      <ellipse cx="64" cy="14" rx="9" ry="3.5" fill="#2e1b0d" stroke="#141812" stroke-width="1"/>
      <ellipse cx="112" cy="7" rx="8" ry="3" fill="#754a28" stroke="#141812" stroke-width="1"/>
      <ellipse cx="145" cy="15" rx="7" ry="3" fill="#331d0e" stroke="#141812" stroke-width="1"/>
      <path d="M0 10 Q25 6 48 11 T96 9 T160 11" fill="none" stroke="#c88d42" stroke-width="1.2" opacity="0.85"/>
      <path d="M15 16 Q42 19 72 15 T132 17" fill="none" stroke="#9e6b34" stroke-width="1" opacity="0.75"/>
      <circle cx="38" cy="7" r="2.1" fill="#e6dcc8" stroke="#141812" stroke-width="0.9"/>
      <circle cx="88" cy="15" r="2.3" fill="#dfd2b8" stroke="#141812" stroke-width="0.9"/>
      <circle cx="131" cy="8" r="1.9" fill="#e6dcc8" stroke="#141812" stroke-width="0.9"/>
      <circle cx="52" cy="5" r="1.4" fill="#141812"/>
      <circle cx="99" cy="10" r="1.6" fill="#141812"/>
      <circle cx="152" cy="6" r="1.4" fill="#141812"/>
    </svg>`
  );

  return (
    <div
      style={{
        width: '100%',
        height: 22,
        borderTop: '2.5px solid #141812',
        borderBottom: '2.5px solid #141812',
        backgroundColor: '#4d2f18',
        backgroundImage: `url("data:image/svg+xml,${soilSvg}")`,
        backgroundRepeat: 'repeat-x',
        backgroundSize: '160px 22px',
        boxShadow: 'inset 0 2px 0 rgba(212,168,67,0.18), inset 0 -2px 0 rgba(20,24,18,0.45)',
      }}
    />
  );
}

function ProdutoCard({ p }: { p: Product }) {
  const { addToCart } = useCartStore();
  const [adicionado, setAdicionado] = useState(false);
  const [expandido, setExpandido] = useState(false);

  const [selectedVariant, setSelectedVariant] = useState(() => {
    const disponiveis = p.variants?.filter((v) => v.stock > 0);
    return disponiveis && disponiveis.length > 0 ? disponiveis[0] : p.variants?.[0];
  });

  const precoAtual = selectedVariant ? selectedVariant.price : p.preco;
  const precoOriginalAtual = selectedVariant ? selectedVariant.originalPrice : p.precoOriginal;
  const emEstoque = selectedVariant ? selectedVariant.stock > 0 : p.emEstoque;
  const desconto =
    precoOriginalAtual > precoAtual ? Math.round((1 - precoAtual / precoOriginalAtual) * 100) : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!emEstoque) return;

    try {
      trackEvent('PRODUCT_CLICK', {
        productId: String(p.id),
        productName: `${p.nome} ${selectedVariant?.size ? `(${selectedVariant.size})` : ''}`,
      });
    } catch (err) {
      console.warn('Erro ao registrar clique:', err);
    }

    addToCart({
      id: `${p.id}-${selectedVariant?.id || selectedVariant?.size || 'default'}`,
      productId: p.id,
      variantId: selectedVariant?.id,
      name: p.nome,
      size: selectedVariant?.size || p.subtitulo || 'Padrão',
      price: precoAtual,
      originalPrice: precoOriginalAtual,
      quantity: 1,
      weight: selectedVariant?.weight || 1000,
      image: p.imagens?.[0] || '',
    });

    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1400);
  };

  return (
    <div className="card-produto-ink">
      <div
        onClick={() => {
          setExpandido(!expandido);
          try {
            trackEvent('PRODUCT_CLICK', {
              productId: String(p.id),
              productName: p.nome,
            });
          } catch (err) {
            console.warn('Erro ao registrar clique no card:', err);
          }
        }}
        style={{ color: 'inherit', display: 'block', cursor: 'pointer' }}
      >
        <Link
          href={`/produto/${p.id}`}
          onClick={(e) => e.stopPropagation()}
          style={{ display: 'block', position: 'relative', overflow: 'hidden', borderBottom: '2px solid #141812', textDecoration: 'none' }}
        >
          <ImagemProduto src={p.imagens?.[0] || ''} alt={p.nome} categoria={p.categoria} />

          {p.fase && (
            <span
              className="fase-badge-ink"
              style={{
                position: 'absolute',
                top: 8,
                left: 8,
                background: p.acento || '#65c928',
              }}
            >
              {p.fase}
            </span>
          )}

          {desconto > 0 && emEstoque && (
            <span
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: '#d946ef',
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 900,
                padding: '3px 8px',
                borderRadius: 6,
                border: '1.5px solid #141812',
                boxShadow: '2px 2px 0 #141812',
              }}
            >
              -{desconto}%
            </span>
          )}

          {!emEstoque && (
            <span
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: '#57534e',
                color: '#ffffff',
                fontSize: 9.5,
                fontWeight: 900,
                padding: '3px 8px',
                borderRadius: 6,
                border: '1.5px solid #141812',
              }}
            >
              Esgotado
            </span>
          )}
        </Link>

        <div style={{ padding: '12px 14px 4px' }}>
          <h3
            style={{
              fontSize: 14.5,
              fontWeight: 900,
              color: '#141812',
              margin: '0 0 5px',
              lineHeight: 1.25,
              letterSpacing: '-0.01em',
            }}
          >
            <Link
              href={`/produto/${p.id}`}
              onClick={(e) => e.stopPropagation()}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              {p.nome}
            </Link>
          </h3>
          <p
            style={{
              fontSize: 11.5,
              color: '#44403c',
              lineHeight: 1.4,
              margin: '0 0 4px',
              ...(expandido
                ? { display: 'block', overflow: 'visible' }
                : { display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }),
            }}
          >
            {expandido ? p.descricao || p.descricaoCurta : p.descricaoCurta}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setExpandido(!expandido);
              try {
                trackEvent('PRODUCT_CLICK', {
                  productId: String(p.id),
                  productName: p.nome,
                });
              } catch {}
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              fontSize: 10.5,
              fontWeight: 900,
              color: '#166534',
              cursor: 'pointer',
              marginBottom: 8,
              display: 'inline-block',
              textDecoration: 'underline',
            }}
          >
            {expandido ? '▲ Ver menos' : '▼ Ler descrição completa'}
          </button>
          <Link
            href={`/produto/${p.id}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              fontSize: 10.5,
              fontWeight: 900,
              color: '#141812',
              marginLeft: 10,
              textDecoration: 'underline',
            }}
          >
            Ver página →
          </Link>
        </div>
      </div>

      {p.variants && p.variants.length > 1 && (
        <div style={{ padding: '0 14px 8px' }}>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {p.variants.map((v) => {
              const ativo = selectedVariant?.size === v.size;
              const semEstoque = v.stock <= 0;
              return (
                <button
                  key={v.id || v.size}
                  type="button"
                  disabled={semEstoque}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVariant(v);
                    try {
                      trackEvent('PRODUCT_CLICK', {
                        productId: String(p.id),
                        productName: `${p.nome} (${v.size})`,
                      });
                    } catch {}
                  }}
                  style={{
                    padding: '3px 8px',
                    borderRadius: 6,
                    fontSize: 10.5,
                    fontWeight: 900,
                    cursor: semEstoque ? 'not-allowed' : 'pointer',
                    border: '1.5px solid #141812',
                    boxShadow: ativo ? '2px 2px 0 #141812' : 'none',
                    background: ativo ? '#65c928' : semEstoque ? '#e7e5e4' : '#faf6ec',
                    color: semEstoque ? '#78716c' : '#141812',
                    textDecoration: semEstoque ? 'line-through' : 'none',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {v.size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ padding: '8px 14px 14px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            paddingTop: 10,
            borderTop: '1.5px dashed #141812',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <div>
            <span style={{ fontSize: 9.5, color: '#57534e', display: 'block', fontWeight: 800, textTransform: 'uppercase' }}>
              {selectedVariant?.size ? `Emb. ${selectedVariant.size}` : 'À vista'}
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 16, fontWeight: 900, color: '#141812' }}>
                R$ {precoAtual.toFixed(2).replace('.', ',')}
              </span>
              {desconto > 0 && (
                <span style={{ fontSize: 10.5, color: '#78716c', textDecoration: 'line-through', fontWeight: 700 }}>
                  R$ {precoOriginalAtual.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!emEstoque}
            aria-label={`Comprar ${p.nome}`}
            className={`btn-card-ink ${adicionado ? 'is-added' : ''}`}
            style={{ opacity: emEstoque ? 1 : 0.5, cursor: emEstoque ? 'pointer' : 'not-allowed' }}
          >
            {!emEstoque ? (
              'Esgotado'
            ) : adicionado ? (
              <>
                <Check size={13} /> Na Sacola
              </>
            ) : (
              <>
                <ShoppingCart size={13} /> Comprar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

const INFO_CATEGORIA_MAP: Record<
  string,
  { categoria: 'substrato' | 'nutriente' | 'emenda' | 'mineral'; fase: string; acento: string }
> = {
  substratos:      { categoria: 'substrato', fase: 'Substrato',          acento: '#65c928' },
  condicionadores: { categoria: 'substrato', fase: 'Aeração & Drenagem', acento: '#38bdf8' },
  fertilizantes:   { categoria: 'nutriente', fase: 'Nutrição Líquida',   acento: '#f59e0b' },
  adubos:          { categoria: 'emenda',    fase: 'Adubo Orgânico',     acento: '#fb923c' },
  minerais:        { categoria: 'mineral',   fase: 'Insumo Mineral',     acento: '#d946ef' },
};

function formatarProdutoSupabase(p: any): Product {
  const info = INFO_CATEGORIA_MAP[p.category] || {
    categoria: 'substrato',
    fase: 'Produto',
    acento: '#65c928',
  };
  const sortedVariants = p.variants
    ? [...p.variants].sort((a: any, b: any) => {
        const wA = Number(a.weight || 0);
        const wB = Number(b.weight || 0);
        if (wA > 0 && wB > 0 && wA !== wB) return wA - wB;
        return Number(a.price || 0) - Number(b.price || 0);
      })
    : [];
  const disponiveis = sortedVariants.filter((v: any) => Number(v.stock) > 0);
  const base = disponiveis.length > 0 ? disponiveis : sortedVariants;
  const maisBarata = base.length > 0 ? base[0] : { price: 0, originalPrice: 0 };
  const estoqueTotal = sortedVariants.reduce((acc: number, v: any) => acc + (Number(v.stock) || 0), 0);

  return {
    id: p.id,
    name: p.name,
    nome: p.name,
    slug: p.slug,
    category: p.category,
    categoria: info.categoria,
    subtitulo: sortedVariants.map((v: any) => v.size).join(' · '),
    description: p.description || '',
    descricao: p.description || '',
    descricaoCurta: p.description || '',
    features: p.features || [],
    tags: [...(p.features || []), info.fase, p.category],
    images: p.images || [],
    imagens: p.images || [],
    variants: sortedVariants,
    preco: Number(maisBarata.price || 0),
    precoOriginal: Number(maisBarata.originalPrice || 0),
    fase: info.fase,
    acento: info.acento,
    estoque: estoqueTotal,
    emEstoque: estoqueTotal > 0,
  } as Product;
}

export default function HomePage() {
  const { addToCart } = useCartStore();
  const [listaProdutos, setListaProdutos] = useState<Product[]>(produtos as Product[]);
  const [faqAberto, setFaqAberto] = useState<number | null>(null);
  const [cultivoAtivo, setCultivoAtivo] = useState<'solo' | 'hidroponia'>('solo');
  const [imagemModal, setImagemModal] = useState<string | null>(null);
  const [heroImgErro, setHeroImgErro] = useState(false);
  const [seloImgErro, setSeloImgErro] = useState(false);
  const [triadeImgErro, setTriadeImgErro] = useState(false);
  const [triadeAdicionada, setTriadeAdicionada] = useState(false);

  const handleAddTriade = () => {
    const triadeAlvos = [
      { id: '58206317707', key: 'bio-start' },
      { id: '58256489886', key: 'bio-green' },
      { id: '58256489392', key: 'bio-potassium' },
    ];

    let adicionouAlgum = false;
    for (const alvo of triadeAlvos) {
      const prod =
        listaProdutos.find((p) => String(p.id) === alvo.id) ||
        listaProdutos.find(
          (p) =>
            (p.slug || '').toLowerCase().includes(alvo.key) ||
            (p.nome || '').toLowerCase().includes(alvo.key)
        );
      if (!prod) continue;

      const disponiveis = prod.variants?.filter((v) => v.stock > 0);
      const v =
        disponiveis && disponiveis.length > 0
          ? disponiveis[0]
          : prod.variants?.[0];

      const preco = v ? v.price : prod.preco;
      const precoOrig = v ? v.originalPrice : prod.precoOriginal;

      addToCart({
        id: `${prod.id}-${v?.id || v?.size || 'default'}`,
        productId: prod.id,
        variantId: v?.id,
        name: prod.nome,
        size: v?.size || prod.subtitulo || '1L',
        price: preco,
        originalPrice: precoOrig,
        quantity: 1,
        weight: v?.weight || 1000,
        image: prod.imagens?.[0] || '',
      });
      adicionouAlgum = true;
    }

    if (adicionouAlgum) {
      try {
        trackEvent('PRODUCT_CLICK', {
          productId: 'triade-nutricional',
          productName: 'Programa Nutricional BIOFLOW Completo (3 Líquidos)',
        });
      } catch {}
      setTriadeAdicionada(true);
      setTimeout(() => setTriadeAdicionada(false), 2500);
    }
  };

  useEffect(() => {
    try {
      trackEvent('VISIT');
    } catch {}
  }, []);

  useEffect(() => {
    async function carregarProdutosDoSupabase() {
      try {
        const res = await fetch('/api/admin/products', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (data.ok && Array.isArray(data.products) && data.products.length > 0) {
          setListaProdutos(data.products.map(formatarProdutoSupabase));
        }
      } catch (err) {
        console.error('Erro ao conectar ao Supabase:', err);
      }
    }
    carregarProdutosDoSupabase();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setImagemModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const nutrientes = listaProdutos.filter((p) => p.categoria === 'nutriente');
  const solos = listaProdutos.filter((p) => (p.categoria as string) === 'solo' || p.categoria === 'substrato');
  const emendas = listaProdutos.filter((p) => p.categoria === 'emenda');
  const minerais = listaProdutos.filter((p) => p.categoria === 'mineral');

  const depoimentosMock = [
    {
      autor: 'Carlos M. - Vasos e Estufa',
      tag: 'Cliente Verificado',
      texto: 'A aeração do BioMix com Bio-Start colonizou o vaso em 10 dias. O florescimento mais cheio e vigoroso é nítido.',
    },
    {
      autor: 'Fernanda V. - Hortaliças Gourmet',
      tag: 'Produtora Comercial',
      texto: 'Nutrientes Bioflow com 10% Bio-Humus intensificaram o perfume das flores e o sabor da colheita.',
    },
    {
      autor: 'Guilherme S. - Hidroponia Passiva',
      tag: 'Cliente Verificado',
      texto: 'Coco Mix 50/50 tem condutividade limpa. Resposta imediata na copa das plantas em 24h.',
    },
    {
      autor: 'Rafael T. - Cultivo Indoor',
      tag: 'Cliente Verificado',
      texto: 'Substrato Rico manteve a umidade equilibrada sem compactar, com raízes brancas e saudáveis.',
    },
    {
      autor: 'Mariana L. - Orquídeas & Flores',
      tag: 'Cliente Verificado',
      texto: 'Bio-Potassium junto com a perlita grossa deu muito mais firmeza e duração às florações.',
    },
    {
      autor: 'Lucas P. - Horta Orgânica',
      tag: 'Cliente Verificado',
      texto: 'Super-Solo Completo já veio pronto para uso e simplificou toda a adubação do ciclo.',
    },
  ];

  return (
    <div
      className="paper-bg"
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        backgroundColor: '#f6f1e4',
        minHeight: '100vh',
        color: '#141812',
      }}
    >
      <style>{`

        .paper-bg {
          background-image:
            repeating-linear-gradient(45deg, rgba(20, 24, 18, 0.018) 0px, rgba(20, 24, 18, 0.018) 1px, transparent 1px, transparent 9px),
            repeating-linear-gradient(-45deg, rgba(20, 24, 18, 0.014) 0px, rgba(20, 24, 18, 0.014) 1px, transparent 1px, transparent 11px);
        }

        .hatch-subtle {
          background-image:
            repeating-linear-gradient(-45deg, rgba(20, 24, 18, 0.045) 0px, rgba(20, 24, 18, 0.045) 1px, transparent 1px, transparent 7px);
        }

        .hatch-dark {
          background-color: #0f2314;
          background-image:
            repeating-linear-gradient(45deg, rgba(246, 241, 228, 0.03) 0px, rgba(246, 241, 228, 0.03) 1px, transparent 1px, transparent 8px),
            repeating-linear-gradient(-45deg, rgba(101, 201, 40, 0.03) 0px, rgba(101, 201, 40, 0.03) 1px, transparent 1px, transparent 10px);
        }

        .btn-ink-primary {
          background: #f59e0b;
          color: #141812;
          font-weight: 900;
          border-radius: 9px;
          border: 2px solid #141812;
          box-shadow: 4px 4px 0 #141812;
          transition: all 0.15s ease;
        }
        .btn-ink-primary:hover {
          background: #fbbf24;
          transform: translate(-1px, -1px);
          box-shadow: 5px 5px 0 #141812;
        }

        .btn-ink-secondary {
          background: #f6f1e4;
          color: #141812;
          font-weight: 900;
          border-radius: 9px;
          border: 2px solid #141812;
          box-shadow: 4px 4px 0 #141812;
          transition: all 0.15s ease;
        }
        .btn-ink-secondary:hover {
          background: #ffffff;
          transform: translate(-1px, -1px);
          box-shadow: 5px 5px 0 #141812;
        }

        .btn-card-ink {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 2px solid #141812;
          box-shadow: 3px 3px 0 #141812;
          cursor: pointer;
          font-weight: 900;
          font-size: 11.5px;
          background: #f59e0b;
          color: #141812;
          transition: all 0.15s ease;
        }
        .btn-card-ink:hover {
          background: #65c928 !important;
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0 #141812;
        }
        .btn-card-ink.is-added {
          background: #65c928 !important;
        }

        .card-produto-ink {
          background: #fffdf7;
          border-radius: 12px;
          overflow: hidden;
          border: 2px solid #141812;
          box-shadow: 4px 4px 0 #141812;
          transition: all 0.18s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .card-produto-ink:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 #141812;
        }

        .fase-badge-ink {
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 3px 8px;
          border-radius: 6px;
          color: #141812;
          border: 1.5px solid #141812;
          box-shadow: 2px 2px 0 #141812;
        }

        .tag-componente-ink {
          font-size: 11px;
          font-weight: 800;
          background: #f6f1e4;
          color: #141812;
          padding: 5px 11px;
          border-radius: 7px;
          border: 1.5px solid #141812;
          box-shadow: 2px 2px 0 #141812;
        }

        .selo-ink {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: #65c928;
          border: 2px solid #141812;
          box-shadow: 3px 3px 0 #141812;
          color: #141812;
          font-size: 10.5px;
          font-weight: 900;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 7px;
        }

        .section-pill-ink {
          display: inline-block;
          font-size: 10.5px;
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #141812;
          background: #f59e0b;
          border: 1.5px solid #141812;
          box-shadow: 2px 2px 0 #141812;
          padding: 3px 10px;
          border-radius: 6px;
          margin-bottom: 10px;
        }

        .compare-card-ink {
          border-radius: 12px;
          padding: 18px 20px;
          border: 2px solid #141812;
          box-shadow: 4px 4px 0 #141812;
        }

        .review-card-item {
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }
        .review-card-item:hover {
          transform: translate(-2px, -2px);
          box-shadow: 6px 6px 0 #141812;
        }
        .review-overlay {
          position: absolute;
          inset: 0;
          background: rgba(15, 35, 20, 0.6);
          opacity: 0;
          transition: opacity 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          color: #ffffff;
          font-size: 12px;
          font-weight: 900;
        }
        .review-card-item:hover .review-overlay {
          opacity: 1;
        }
      `}</style>

      {/* HEADER */}
      <SiteHeader />

      {/* HERO SECTION - GRAVURA BOTÂNICA HACHURADA */}
      <section
        className="paper-bg"
        style={{
          padding: '44px 18px 42px',
          marginTop: 104,
          borderBottom: '2px solid #141812',
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 28,
            alignItems: 'center',
          }}
        >
          {/* COLUNA ESQUERDA: TEXTO E CTAS */}
          <div>
            <div className="selo-ink" style={{ marginBottom: 16 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#141812' }} />
              Nutrição Organomineral de Precisão
            </div>

            <h1
              style={{
                fontSize: 'clamp(28px, 4.2vw, 46px)',
                fontWeight: 900,
                lineHeight: 1.08,
                color: '#141812',
                margin: '0 0 8px',
                letterSpacing: '-0.03em',
              }}
            >
              Cultivo com rigor técnico.{' '}
              <span style={{ color: '#15803d' }}>
                Resultados no peso e aroma.
              </span>
            </h1>

            <p
              style={{
                fontSize: 14.5,
                color: '#3f3b32',
                lineHeight: 1.55,
                margin: '12px 0 18px',
                fontWeight: 600,
              }}
            >
              Biologia ativa com EM1 integrado e minerais biodisponíveis. Substratos com aeração calibrada e linha líquida balanceada para cada fase.
            </p>

            {/* SELETOR SOLO vs HIDROPONIA */}
            <div
              style={{
                display: 'inline-flex',
                background: '#efe8d6',
                borderRadius: 9,
                padding: 4,
                marginBottom: 12,
                border: '2px solid #141812',
                boxShadow: '3px 3px 0 #141812',
              }}
            >
              {(['solo', 'hidroponia'] as const).map((tipo) => (
                <button
                  key={tipo}
                  onClick={() => setCultivoAtivo(tipo)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 6,
                    border: cultivoAtivo === tipo ? '1.5px solid #141812' : '1.5px solid transparent',
                    cursor: 'pointer',
                    fontWeight: 900,
                    fontSize: 12,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    background:
                      cultivoAtivo === tipo ? (tipo === 'solo' ? '#65c928' : '#38bdf8') : 'transparent',
                    color: '#141812',
                  }}
                >
                  {tipo === 'solo' ? <Leaf size={13} /> : <Droplets size={13} />}
                  {tipo === 'solo' ? 'Solo Orgânico' : 'Hidroponia & Clones'}
                </button>
              ))}
            </div>

            <div
              className="hatch-subtle"
              style={{
                backgroundColor: '#fffdf7',
                border: '2px solid #141812',
                boxShadow: '3px 3px 0 #141812',
                borderRadius: 10,
                padding: '10px 14px',
                marginBottom: 20,
              }}
            >
              {cultivoAtivo === 'solo' ? (
                <p style={{ color: '#141812', fontSize: 12, lineHeight: 1.45, margin: 0, fontWeight: 600 }}>
                  🌱 <strong>Solo Orgânico:</strong> Use base <strong>Bio-Mix</strong> com 20-30% de <strong>Bio-Humus</strong>. Aplique Bio-Start e Bio-Green por rega.
                </p>
              ) : (
                <p style={{ color: '#141812', fontSize: 12, lineHeight: 1.45, margin: 0, fontWeight: 600 }}>
                  💧 <strong>Hidroponia:</strong> Use <strong>Coco Mix (50/50)</strong> inerte para fertirrigação frequente com resposta imediata.
                </p>
              )}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18 }}>
              <a
                href="#nutrientes"
                className="btn-ink-primary"
                style={{ padding: '11px 22px', fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 7, textDecoration: 'none' }}
              >
                Ver Catálogo <ArrowRight size={15} />
              </a>
              <Link
                href="/dashboard"
                className="btn-ink-secondary"
                style={{ padding: '11px 18px', fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 7, textDecoration: 'none' }}
              >
                <UserCheck size={15} /> Minha Conta / Pedidos
              </Link>
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              {[
                { icon: ShieldCheck, texto: 'Compra Segura' },
                { icon: Truck, texto: 'Envio Brasil' },
                { icon: CreditCard, texto: 'Pix c/ Desconto & 12x' },
              ].map(({ icon: Icon, texto }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Icon size={14} color="#166534" />
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: '#141812' }}>{texto}</span>
                </div>
              ))}
            </div>
          </div>

          {/* COLUNA DIREITA: MOLDURA DE GRAVURA COM ARTE HACHURADA */}
          <div
            style={{
              background: '#fffdf7',
              border: '2.5px solid #141812',
              boxShadow: '7px 7px 0 #141812',
              borderRadius: 14,
              padding: 10,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'relative',
                border: '1.5px solid #141812',
                borderRadius: 8,
                overflow: 'hidden',
                background: '#f4efe2',
                aspectRatio: '16 / 9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {!heroImgErro ? (
                <Image
                  src="/images/hero-bioflow-hachurado.png"
                  alt="Ecossistema Organomineral BIOFLOW em gravura hachurada"
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 100vw, 540px"
                  onError={() => setHeroImgErro(true)}
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className="hatch-subtle" style={{ padding: 24, textAlign: 'center' }}>
                  <Leaf size={36} color="#166534" />
                  <p style={{ fontSize: 12, fontWeight: 900, margin: '8px 0 0' }}>
                    BIOFLOW • ARTE BOTÂNICA HACHURADA
                  </p>
                </div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 8,
                fontSize: 10.5,
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              <span style={{ color: '#166534' }}>● Bio-Green (Folhas)</span>
              <span style={{ color: '#c2410c' }}>● Bio-Start (Raízes)</span>
              <span style={{ color: '#a21caf' }}>● Bio-Potassium (Flores)</span>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />
      <HatchDivider accent="#65c928" />

      {/* COMPARAÇÃO */}
      <section id="como-funciona" style={{ padding: '44px 18px', background: '#efe8d6' }}>
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 28, textAlign: 'center' }}>
            {!seloImgErro && (
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  overflow: 'hidden',
                  border: '2px solid #141812',
                  boxShadow: '3px 3px 0 #141812',
                  background: '#f4efe2',
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/images/selo-organomineral-hachurado.png"
                  alt="Selo Organomineral BIOFLOW"
                  width={72}
                  height={72}
                  onError={() => setSeloImgErro(true)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}
            <div>
              <div className="section-pill-ink">Diferencial Tecnológico</div>
              <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 900, color: '#141812', margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                Organomineral vs. Alternativas Comuns
              </h2>
              <p style={{ color: '#44403c', maxWidth: 480, margin: '0 auto', lineHeight: 1.5, fontSize: 13, fontWeight: 600 }}>
                Nutrição de precisão com ativação da microbiologia do solo.
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            <div className="compare-card-ink" style={{ background: '#fffdf7' }}>
              <div style={{ height: 6, background: '#ef4444', border: '1.5px solid #141812', borderRadius: 4, marginBottom: 12 }} />
              <div style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#991b1b', marginBottom: 4 }}>
                Químico Sintético Puro
              </div>
              <p style={{ fontSize: 14, fontWeight: 900, color: '#141812', marginBottom: 12, lineHeight: 1.3 }}>
                Rápido, porém agressivo às raízes.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {[
                  'Saliniza e acidifica o solo',
                  'Elimina microbiota benéfica',
                  'Flores e frutos com menos aroma e durabilidade',
                  'Exige enxágues frequentes do substrato',
                ].map((item, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#44403c', fontWeight: 600 }}>
                    <span style={{ color: '#dc2626', fontWeight: 900 }}>✕</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="compare-card-ink hatch-dark" style={{ position: 'relative', boxShadow: '6px 6px 0 #141812' }}>
              <span
                style={{
                  position: 'absolute',
                  top: -11,
                  right: 14,
                  background: '#65c928',
                  color: '#141812',
                  fontSize: 9.5,
                  fontWeight: 900,
                  padding: '3px 9px',
                  borderRadius: 6,
                  border: '2px solid #141812',
                  textTransform: 'uppercase',
                }}
              >
                Recomendado
              </span>
              <div style={{ height: 6, background: '#65c928', border: '1.5px solid #f6f1e4', borderRadius: 4, marginBottom: 12 }} />
              <div style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#f59e0b', marginBottom: 4 }}>
                BIOFLOW Organomineral
              </div>
              <p style={{ fontSize: 14, fontWeight: 900, color: '#f6f1e4', marginBottom: 12, lineHeight: 1.3 }}>
                Microbiota viva + minerais quelados.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {[
                  'Nutrição imediata sem queimar raízes',
                  'Intensifica aromas, coloração e vigor das flores',
                  'Ideal para solo vivo e hidroponia',
                  'Sem acúmulo de sais tóxicos',
                ].map((item, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#f6f1e4', fontWeight: 600 }}>
                    <span style={{ color: '#65c928', fontWeight: 900 }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="compare-card-ink" style={{ background: '#fffdf7' }}>
              <div style={{ height: 6, background: '#f59e0b', border: '1.5px solid #141812', borderRadius: 4, marginBottom: 12 }} />
              <div style={{ fontSize: 10.5, fontWeight: 900, letterSpacing: '0.07em', textTransform: 'uppercase', color: '#b45309', marginBottom: 4 }}>
                Orgânico Convencional
              </div>
              <p style={{ fontSize: 14, fontWeight: 900, color: '#141812', marginBottom: 12, lineHeight: 1.3 }}>
                Seguro, porém de absorção lenta.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
                {[
                  'Liberação lenta dependente do clima',
                  'Dificuldade em gotejo e rega automática',
                  'Risco de deficiências na fase de floração',
                  'Menor previsibilidade de dosagem',
                ].map((item, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: '#44403c', fontWeight: 600 }}>
                    <span style={{ color: '#d97706', fontWeight: 900 }}>–</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <HatchDivider accent="#f59e0b" />

      {/* NUTRIENTES LÍQUIDOS */}
      <section id="nutrientes" className="paper-bg" style={{ padding: '44px 18px' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div className="section-pill-ink" style={{ background: '#65c928' }}>Fertirrigação & Estimulantes</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 900, color: '#141812', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
              Linha Líquida por Fase
            </h2>
            <p style={{ color: '#44403c', maxWidth: 460, margin: '0 auto', lineHeight: 1.5, fontSize: 13, fontWeight: 600 }}>
              Bioestimulantes concentrados para enraizamento, biomassa e floração.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 18 }}>
            {nutrientes.map((p) => (
              <ProdutoCard key={p.id} p={p} />
            ))}
          </div>

          {/* BANNER TRÍADE NUTRICIONAL COM ILUSTRAÇÃO DOS 3 FRASCOS */}
          <div
            className="hatch-dark"
            style={{
              marginTop: 30,
              borderRadius: 14,
              border: '2.5px solid #141812',
              boxShadow: '6px 6px 0 #141812',
              padding: '20px 24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <Sparkles size={15} color="#f59e0b" />
                <span style={{ color: '#f59e0b', fontWeight: 900, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Tríade Nutricional
                </span>
              </div>
              <h3 style={{ fontWeight: 900, color: '#f6f1e4', fontSize: 19, margin: '0 0 6px', lineHeight: 1.2 }}>
                Programa Nutricional BIOFLOW Completo
              </h3>
              <p style={{ color: 'rgba(246,241,228,0.82)', fontSize: 12.5, margin: '0 0 16px', lineHeight: 1.5 }}>
                Bio-Start® + Bio-Green® + Bio-Potassium® com EM1 ativado para acompanhar todo o ciclo do cultivo.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleAddTriade}
                  className="btn-ink-primary"
                  style={{
                    padding: '10px 18px',
                    fontSize: 12.5,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    background: triadeAdicionada ? '#65c928' : undefined,
                  }}
                >
                  {triadeAdicionada ? (
                    <>
                      <Check size={15} /> 3 Líquidos Adicionados!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={15} /> Adicionar ao Carrinho
                    </>
                  )}
                </button>

                {triadeAdicionada && (
                  <Link
                    href="/carrinho"
                    style={{
                      color: '#f59e0b',
                      fontSize: 12,
                      fontWeight: 800,
                      textDecoration: 'underline',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3,
                    }}
                  >
                    Ir para o Carrinho <ChevronRight size={14} />
                  </Link>
                )}
              </div>
            </div>

            {!triadeImgErro && (
              <div
                style={{
                  border: '2px solid #f6f1e4',
                  borderRadius: 10,
                  overflow: 'hidden',
                  background: '#0f1f14',
                }}
              >
                <Image
                  src="/images/banner-triade-hachurado.png"
                  alt="Tríade Bio-Start, Bio-Green e Bio-Potassium em gravura hachurada"
                  width={640}
                  height={360}
                  sizes="(max-width: 768px) 100vw, 480px"
                  onError={() => setTriadeImgErro(true)}
                  style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <HatchDivider accent="#d946ef" />

      {/* SUBSTRATOS & ADUBOS */}
      <section id="solos" style={{ padding: '44px 18px', background: '#efe8d6' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 18 }}>
            <div className="section-pill-ink" style={{ background: '#38bdf8' }}>Física do Solo & Substratos</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 900, color: '#141812', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
              Substratos, Condicionadores & Adubos
            </h2>
            <p style={{ color: '#44403c', maxWidth: 480, margin: '0 auto', lineHeight: 1.5, fontSize: 13, fontWeight: 600 }}>
              Equilíbrio preciso entre aeração, retenção de água e aporte orgânico.
            </p>
          </div>

          <div
            style={{
              background: '#fffdf7',
              border: '2px solid #141812',
              boxShadow: '3px 3px 0 #141812',
              borderRadius: 10,
              padding: '11px 15px',
              margin: '14px 0 22px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Droplets size={17} color="#0284c7" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: 12.5, color: '#141812', margin: 0, lineHeight: 1.45, fontWeight: 600 }}>
              <strong>Hidroponia Semi-Orgânica:</strong> Use 90% inerte (Coco Mix ou Perlita + Casca) com <strong>10% de Bio-Humus</strong>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 18 }}>
            {solos.concat(emendas).map((p) => (
              <ProdutoCard key={p.id} p={p} />
            ))}
          </div>

          {minerais.length > 0 && (
            <div id="minerais" style={{ marginTop: 40 }}>
              <div style={{ textAlign: 'center', marginBottom: 22 }}>
                <div className="section-pill-ink" style={{ background: '#d946ef', color: '#ffffff' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Gem size={12} /> Correção & Nutrição Mineral
                  </span>
                </div>
                <h2 style={{ fontSize: 'clamp(20px, 3.2vw, 28px)', fontWeight: 900, color: '#141812', margin: 0, letterSpacing: '-0.02em' }}>
                  Insumos Minerais & Granulados
                </h2>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 18 }}>
                {minerais.map((p) => (
                  <ProdutoCard key={p.id} p={p} />
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              marginTop: 26,
              background: '#fffdf7',
              borderRadius: 12,
              padding: '16px 18px',
              border: '2px solid #141812',
              boxShadow: '4px 4px 0 #141812',
            }}
          >
            <p style={{ fontWeight: 900, color: '#141812', marginBottom: 10, fontSize: 11.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Componentes puros disponíveis:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[
                'Bio-Turfa Sphagnum',
                'Bio-Arroz Carbon',
                'Bio-Humus Puro',
                'Bokashi Orgânico',
                'Bio-Mamona Torta',
                'Bio-Melaço de Cana',
                'Bio-Perlita Expandida',
                'Fibra de Coco Lavada',
              ].map((c, i) => (
                <span key={i} className="tag-componente-ink">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HatchDivider accent="#65c928" />

      {/* AVALIAÇÕES */}
      <section
        id="resultados"
        style={{
          padding: '52px 18px',
          backgroundColor: '#08170b',
          backgroundImage:
            "linear-gradient(180deg, rgba(8,22,10,0.45) 0%, rgba(8,22,10,0.68) 100%), url('/images/bg-depoimentos-hachurado.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div style={{ maxWidth: 1060, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 26 }}>
            <div className="section-pill-ink">Depoimentos Reais</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 900, color: '#f6f1e4', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
              Resultados no Cultivo
            </h2>
            <p style={{ color: 'rgba(246,241,228,0.78)', fontSize: 13, margin: '0 auto', maxWidth: 440, fontWeight: 500 }}>
              Relatos e colheitas reais da comunidade BIOFLOW.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            {depoimentosMock.map((item, i) => (
              <PrintReview
                key={i}
                src={`/imgs/reviews/review-${i + 1}.jpg`}
                index={i + 1}
                autor={item.autor}
                tag={item.tag}
                depoimento={item.texto}
                onImageClick={(src) => setImagemModal(src)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* MODAL LIGHTBOX */}
      {imagemModal && (
        <div
          onClick={() => setImagemModal(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(20, 24, 18, 0.88)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '92vw',
              maxHeight: '88vh',
              borderRadius: 14,
              overflow: 'hidden',
              border: '3px solid #f6f1e4',
              boxShadow: '8px 8px 0 #141812',
              background: '#0f2314',
            }}
          >
            <button
              onClick={() => setImagemModal(null)}
              aria-label="Fechar visualização"
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                background: '#f59e0b',
                border: '2px solid #141812',
                color: '#141812',
                width: 36,
                height: 36,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
              }}
            >
              <X size={20} />
            </button>
            <img
              src={imagemModal}
              alt="Avaliação ampliada"
              style={{ maxWidth: '100%', maxHeight: '82vh', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>
      )}

      <HatchDivider accent="#f59e0b" />

      {/* FAQ */}
      <section className="paper-bg" style={{ padding: '44px 18px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div className="section-pill-ink" style={{ background: '#65c928' }}>Dúvidas</div>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 30px)', fontWeight: 900, color: '#141812', margin: 0, letterSpacing: '-0.02em' }}>
              Perguntas Frequentes
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqItems.map((item, i) => {
              const isOpen = faqAberto === i;
              return (
                <div
                  key={i}
                  style={{
                    border: '2px solid #141812',
                    boxShadow: isOpen ? '4px 4px 0 #65c928' : '3px 3px 0 #141812',
                    borderRadius: 10,
                    overflow: 'hidden',
                    background: '#fffdf7',
                  }}
                >
                  <button
                    onClick={() => setFaqAberto(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '13px 16px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ fontWeight: 900, color: '#141812', paddingRight: 10, fontSize: 13.5 }}>
                      {item.pergunta}
                    </span>
                    <ChevronDown
                      size={17}
                      color="#141812"
                      style={{
                        flexShrink: 0,
                        transition: 'transform 0.2s ease',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      }}
                    />
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        padding: '10px 16px 14px',
                        fontSize: 12.5,
                        color: '#3f3b32',
                        lineHeight: 1.55,
                        borderTop: '1.5px dashed #141812',
                        fontWeight: 600,
                      }}
                    >
                      {item.resposta}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
