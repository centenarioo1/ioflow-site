// app/produto/[id]/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight,
  FlaskConical,
  Droplets,
  CheckCircle2,
  Lightbulb,
  BookOpen,
  Calculator,
  Layers,
} from 'lucide-react';
import { prisma } from '@/lib/prisma';
import {
  products as fallbackProducts,
  getProdutoPorId,
  getProdutoPorSlug,
  type Product,
} from '@/lib/products';
import { getProductSpec } from '@/lib/productSpecs';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import CartDrawer from '@/components/CartDrawer';
import TrustBar from '@/components/TrustBar';
import WhatsAppButton from '@/components/WhatsAppButton';
import ProductDetailClient from './ProductDetailClient';

export const revalidate = 300;

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');

const INFO_CATEGORIA_MAP: Record<
  string,
  { categoria: Product['categoria']; fase: string; acento: string }
> = {
  substratos: { categoria: 'substrato', fase: 'Substrato', acento: '#65c928' },
  condicionadores: { categoria: 'substrato', fase: 'Aeração & Drenagem', acento: '#38bdf8' },
  fertilizantes: { categoria: 'nutriente', fase: 'Nutrição Líquida', acento: '#f59e0b' },
  adubos: { categoria: 'emenda', fase: 'Adubo Orgânico', acento: '#fb923c' },
  minerais: { categoria: 'mineral', fase: 'Insumo Mineral', acento: '#d946ef' },
};

function toAbsoluteUrl(pathOrUrl: string): string {
  const clean = String(pathOrUrl || '').trim();
  if (!clean) return `${BASE_URL}/images/hero-bioflow-hachurado.png`;
  if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;
  return `${BASE_URL}${clean.startsWith('/') ? '' : '/'}${clean}`;
}

async function buscarProduto(idOrSlug: string): Promise<Product | null> {
  try {
    const dbProd = await prisma.product.findFirst({
      where: {
        ativo: true,
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
      include: {
        variants: { where: { ativo: true } },
      },
    });

    if (dbProd && dbProd.variants.length > 0) {
      const info = INFO_CATEGORIA_MAP[dbProd.category] || {
        categoria: 'substrato',
        fase: 'Produto',
        acento: '#65c928',
      };
      const sortedVariants = [...dbProd.variants].sort((a, b) => {
        const wA = Number(a.weight || 0);
        const wB = Number(b.weight || 0);
        if (wA > 0 && wB > 0 && wA !== wB) return wA - wB;
        return a.price - b.price;
      });
      const disponiveis = sortedVariants.filter((v) => v.stock > 0);
      const base = disponiveis.length > 0 ? disponiveis : sortedVariants;
      const maisBarata = base[0] || sortedVariants[0];
      const estoqueTotal = sortedVariants.reduce((acc, v) => acc + v.stock, 0);

      return {
        id: dbProd.id,
        slug: dbProd.slug,
        name: dbProd.name,
        nome: dbProd.name,
        category: dbProd.category as Product['category'],
        categoria: info.categoria,
        subtitulo: sortedVariants.map((v) => v.size).join(' · '),
        description: dbProd.description,
        descricao: dbProd.description,
        descricaoCurta: dbProd.description,
        features: dbProd.features,
        tags: [...dbProd.features, info.fase, dbProd.category],
        images: dbProd.images,
        imagens: dbProd.images,
        variants: sortedVariants.map((v) => ({
          id: v.id,
          size: v.size,
          price: v.price,
          originalPrice: v.originalPrice,
          stock: v.stock,
          weight: v.weight,
          dimensions: { height: v.height, width: v.width, length: v.length },
        })),
        preco: maisBarata ? maisBarata.price : 0,
        precoOriginal: maisBarata ? maisBarata.originalPrice : 0,
        fase: info.fase,
        acento: info.acento,
        estoque: estoqueTotal,
        emEstoque: estoqueTotal > 0,
      };
    }
  } catch (err) {
    console.warn('[Produto Page] Erro ao buscar produto no Supabase, usando fallback:', err);
  }

  return getProdutoPorId(idOrSlug) || getProdutoPorSlug(idOrSlug) || null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await buscarProduto(id);

  if (!product) {
    return {
      title: 'Produto não encontrado',
      robots: { index: false, follow: false },
    };
  }

  const spec = getProductSpec(product.id, product.category || product.categoria);
  const canonical = `${BASE_URL}/produto/${product.id}`;
  const titleBase = product.nome.length > 52 ? `${product.nome.slice(0, 49)}...` : product.nome;
  const rawDesc = spec.resumoTecnico || product.descricaoCurta || product.description || '';
  const description = rawDesc.slice(0, 158);
  const ogImage = toAbsoluteUrl(product.imagens?.[0] || '');

  return {
    title: { absolute: `${titleBase} | BIOFLOW` },
    description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      url: canonical,
      title: `${product.nome} | BIOFLOW`,
      description,
      siteName: 'BIOFLOW Orgânicos',
      images: [{ url: ogImage, alt: product.nome }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.nome} | BIOFLOW`,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProdutoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await buscarProduto(id);

  if (!product) {
    notFound();
  }

  const spec = getProductSpec(product.id, product.category || product.categoria);
  const canonicalUrl = `${BASE_URL}/produto/${product.id}`;
  const imageUrl = toAbsoluteUrl(product.imagens?.[0] || '');
  const precos = product.variants.map((v) => v.price).filter((p) => p > 0);
  const menorPreco = precos.length > 0 ? Math.min(...precos) : product.preco;
  const maiorPreco = precos.length > 0 ? Math.max(...precos) : product.preco;

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.nome,
    description: `${product.descricao || product.description} ${spec.resumoTecnico}`.trim(),
    image: [imageUrl],
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'BIOFLOW',
    },
    offers:
      precos.length > 1
        ? {
            '@type': 'AggregateOffer',
            url: canonicalUrl,
            priceCurrency: 'BRL',
            lowPrice: menorPreco.toFixed(2),
            highPrice: maiorPreco.toFixed(2),
            offerCount: product.variants.length,
            availability: product.emEstoque
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          }
        : {
            '@type': 'Offer',
            url: canonicalUrl,
            priceCurrency: 'BRL',
            price: menorPreco.toFixed(2),
            availability: product.emEstoque
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            itemCondition: 'https://schema.org/NewCondition',
          },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Produtos', item: `${BASE_URL}/produtos` },
      { '@type': 'ListItem', position: 3, name: product.nome, item: canonicalUrl },
    ],
  };

  const relacionados = fallbackProducts
    .filter((p) => p.id !== product.id && p.categoria === product.categoria)
    .slice(0, 4);

  return (
    <div style={{ background: '#f6f1e4', minHeight: '100vh', color: '#141812', paddingTop: 104 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <SiteHeader />
      <CartDrawer />

      <main style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 18px 64px' }}>
        {/* BREADCRUMB HTML RASTREÁVEL */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            flexWrap: 'wrap',
            fontSize: 12.5,
            fontWeight: 700,
            color: '#57534e',
            marginBottom: 22,
          }}
        >
          <Link href="/" style={{ color: '#15803d', textDecoration: 'none' }}>
            Início
          </Link>
          <ChevronRight size={14} />
          <Link
            href={`/produtos?cat=${product.categoria}`}
            style={{ color: '#15803d', textDecoration: 'none' }}
          >
            {product.fase || 'Produtos'}
          </Link>
          <ChevronRight size={14} />
          <span style={{ color: '#141812' }}>{product.nome}</span>
        </nav>

        <ProductDetailClient product={product} />

        {/* DESCRIÇÃO TÉCNICA COMPLETA, COMPOSIÇÃO & MODO DE USO (HTML NO SERVIDOR) */}
        <section
          aria-label="Especificações e Modo de Uso"
          style={{
            marginTop: 42,
            background: '#fffdf7',
            border: '2.5px solid #141812',
            boxShadow: '6px 6px 0 #141812',
            borderRadius: 16,
            padding: '28px 24px',
          }}
        >
          <div style={{ marginBottom: 24, borderBottom: '2px dashed #141812', paddingBottom: 18 }}>
            <span
              style={{
                display: 'inline-block',
                fontSize: 10.5,
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                background: '#65c928',
                color: '#141812',
                border: '1.5px solid #141812',
                padding: '3px 10px',
                borderRadius: 6,
                marginBottom: 8,
              }}
            >
              Ficha Técnica &amp; Manejo
            </span>
            <h2
              style={{
                fontSize: 'clamp(20px, 2.6vw, 26px)',
                fontWeight: 900,
                color: '#141812',
                margin: '0 0 10px',
                letterSpacing: '-0.02em',
              }}
            >
              Sobre o {product.nome}
            </h2>
            <p
              style={{
                fontSize: 14.5,
                color: '#3f3b32',
                lineHeight: 1.7,
                margin: 0,
                fontWeight: 500,
              }}
            >
              {spec.resumoTecnico}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: 22,
              marginBottom: 24,
            }}
          >
            {/* COMPOSIÇÃO */}
            <div
              style={{
                background: '#f6f1e4',
                border: '2px solid #141812',
                borderRadius: 12,
                padding: '18px 20px',
              }}
            >
              <h3
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: '#141812',
                  margin: '0 0 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <FlaskConical size={18} color="#15803d" /> Composição &amp; Garantias
              </h3>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {spec.composicao.map((item, idx) => (
                  <li
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 8,
                      fontSize: 13.5,
                      color: '#292524',
                      lineHeight: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={15} color="#15803d" style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PARÂMETROS TÉCNICOS */}
            <div
              style={{
                background: '#f6f1e4',
                border: '2px solid #141812',
                borderRadius: 12,
                padding: '18px 20px',
              }}
            >
              <h3
                style={{
                  fontSize: 15,
                  fontWeight: 900,
                  color: '#141812',
                  margin: '0 0 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Layers size={18} color="#15803d" /> Parâmetros de Cultivo
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {spec.parametros.map((param, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderBottom: idx < spec.parametros.length - 1 ? '1px dashed #a8a29e' : 'none',
                      paddingBottom: idx < spec.parametros.length - 1 ? 8 : 0,
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        fontSize: 11,
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        color: '#57534e',
                      }}
                    >
                      {param.label}
                    </span>
                    <strong style={{ fontSize: 13.5, color: '#141812', fontWeight: 800 }}>
                      {param.valor}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* MODO DE USO E DOSAGEM */}
          <div
            style={{
              background: '#ffffff',
              border: '2px solid #141812',
              borderRadius: 12,
              padding: '20px',
              marginBottom: 22,
            }}
          >
            <h3
              style={{
                fontSize: 16,
                fontWeight: 900,
                color: '#141812',
                margin: '0 0 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Droplets size={18} color="#0284c7" /> Modo de Uso &amp; Dosagem Recomendada
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 14,
              }}
            >
              {spec.modoDeUso.map((passo, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#faf6ec',
                    border: '1.5px solid #141812',
                    borderRadius: 10,
                    padding: '14px',
                  }}
                >
                  <strong
                    style={{
                      display: 'block',
                      fontSize: 13.5,
                      fontWeight: 900,
                      color: '#15803d',
                      marginBottom: 6,
                    }}
                  >
                    {idx + 1}. {passo.titulo}
                  </strong>
                  <p style={{ fontSize: 13, color: '#3f3b32', lineHeight: 1.55, margin: 0, fontWeight: 500 }}>
                    {passo.instrucao}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* INDICADO PARA + DICA TÉCNICA */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 16,
              alignItems: 'stretch',
            }}
          >
            <div
              style={{
                background: '#f6f1e4',
                border: '1.5px solid #141812',
                borderRadius: 12,
                padding: '16px 18px',
              }}
            >
              <h3 style={{ fontSize: 13.5, fontWeight: 900, color: '#141812', margin: '0 0 10px', textTransform: 'uppercase' }}>
                Indicado Para
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {spec.indicadoPara.map((ind, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      background: '#fffdf7',
                      color: '#141812',
                      border: '1.5px solid #141812',
                      borderRadius: 7,
                      padding: '4px 10px',
                    }}
                  >
                    ✓ {ind}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                background: '#0f2314',
                color: '#f6f1e4',
                border: '2px solid #141812',
                borderRadius: 12,
                padding: '16px 18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Lightbulb size={18} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 13, lineHeight: 1.55, margin: 0, fontWeight: 600 }}>
                  <strong style={{ color: '#f59e0b' }}>Dica Técnica BIOFLOW®: </strong>
                  {spec.dicaTecnica}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Link
                  href="/guia-cultivo"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 900,
                    background: '#65c928',
                    color: '#141812',
                    padding: '6px 12px',
                    borderRadius: 7,
                    textDecoration: 'none',
                  }}
                >
                  <BookOpen size={14} /> Tabela de Cultivo
                </Link>
                <Link
                  href="/calculadora"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 900,
                    background: '#f59e0b',
                    color: '#141812',
                    padding: '6px 12px',
                    borderRadius: 7,
                    textDecoration: 'none',
                  }}
                >
                  <Calculator size={14} /> Calculadora de Dose
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUTOS RELACIONADOS (LINKAGEM INTERNA REAL) */}
        {relacionados.length > 0 && (
          <section style={{ marginTop: 56 }}>
            <h2
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: '#141812',
                margin: '0 0 18px',
              }}
            >
              Produtos Relacionados
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
                gap: 16,
              }}
            >
              {relacionados.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/produto/${rel.id}`}
                  style={{
                    background: '#fffdf7',
                    border: '2px solid #141812',
                    boxShadow: '4px 4px 0 #141812',
                    borderRadius: 12,
                    padding: 14,
                    textDecoration: 'none',
                    color: '#141812',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        color: '#15803d',
                      }}
                    >
                      {rel.fase}
                    </span>
                    <h3 style={{ fontSize: 14, fontWeight: 900, margin: '4px 0 6px' }}>
                      {rel.nome}
                    </h3>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 900, color: '#15803d' }}>
                    A partir de R$ {rel.preco.toFixed(2).replace('.', ',')}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <TrustBar />
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
