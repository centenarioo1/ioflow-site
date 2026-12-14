// app/api/merchant-feed.xml/route.ts
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/prisma';
import { products as fallbackProducts } from '@/lib/products';

export const dynamic = 'force-dynamic';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');

const PRODUCT_TYPE_MAP: Record<string, string> = {
  substratos: 'Casa e Jardim > Jardinagem > Substratos',
  substrato: 'Casa e Jardim > Jardinagem > Substratos',
  condicionadores: 'Casa e Jardim > Jardinagem > Condicionadores de Solo',
  fertilizantes: 'Casa e Jardim > Jardinagem > Fertilizantes e Nutrientes',
  nutriente: 'Casa e Jardim > Jardinagem > Fertilizantes e Nutrientes',
  adubos: 'Casa e Jardim > Jardinagem > Adubos Orgânicos',
  emenda: 'Casa e Jardim > Jardinagem > Adubos Orgânicos',
  minerais: 'Casa e Jardim > Jardinagem > Insumos Minerais',
  mineral: 'Casa e Jardim > Jardinagem > Insumos Minerais',
};

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function unauthorizedResponse() {
  return new NextResponse('Acesso não autorizado.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="BioFlow Merchant Feed", charset="UTF-8"',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'Vary': 'Authorization',
    },
  });
}

function verificarBasicAuth(req: NextRequest): NextResponse | null {
  const expectedUser = (process.env.MERCHANT_FEED_USER || '').trim();
  const expectedPass = process.env.MERCHANT_FEED_PASS || '';

  // Fail-closed: se as variáveis de ambiente não estiverem configuradas na Vercel, bloqueia o acesso
  if (!expectedUser || !expectedPass) {
    console.error('MERCHANT_FEED_USER ou MERCHANT_FEED_PASS não configurados no servidor.');
    return new NextResponse('Feed indisponível: credenciais não configuradas no servidor.', {
      status: 503,
      headers: {
        'Cache-Control': 'no-store, private',
      },
    });
  }

  const authHeader = req.headers.get('authorization') || '';
  if (!authHeader.startsWith('Basic ')) {
    return unauthorizedResponse();
  }

  let decoded = '';
  try {
    const base64Credentials = authHeader.slice(6).trim();
    decoded = Buffer.from(base64Credentials, 'base64').toString('utf8');
  } catch {
    return unauthorizedResponse();
  }

  const separatorIndex = decoded.indexOf(':');
  if (separatorIndex === -1) {
    return unauthorizedResponse();
  }

  const providedUser = decoded.slice(0, separatorIndex);
  const providedPass = decoded.slice(separatorIndex + 1);

  const userMatch = safeEqual(providedUser, expectedUser);
  const passMatch = safeEqual(providedPass, expectedPass);

  if (!userMatch || !passMatch) {
    return unauthorizedResponse();
  }

  return null;
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toAbsoluteUrl(pathOrUrl: string): string {
  const clean = String(pathOrUrl || '').trim();
  if (!clean) return `${BASE_URL}/images/products/substrato-rico.jpg`;
  if (clean.startsWith('http://') || clean.startsWith('https://')) return clean;
  return `${BASE_URL}${clean.startsWith('/') ? '' : '/'}${clean}`;
}

function formatWeightKg(rawWeight: number): string {
  const w = Number(rawWeight || 0);
  if (!Number.isFinite(w) || w <= 0) return '1.00 kg';
  const kg = w > 100 ? w / 1000 : w;
  return `${Number(kg.toFixed(2))} kg`;
}

function getPriceBucketLabel(price: number): string {
  if (price >= 129) return 'frete-gratis-br-129';
  if (price >= 59.9) return 'frete-gratis-sp-59';
  return 'ate-59';
}

function isProdutoExcluidoDoFeed(name: string, slug?: string | null): boolean {
  const texto = `${name || ''} ${slug || ''}`.toLowerCase();
  return texto.includes('calcario') || texto.includes('calcário');
}

export async function GET(req: NextRequest) {
  const authError = verificarBasicAuth(req);
  if (authError) return authError;

  let catalog: Array<{
    id: string;
    name: string;
    category: string;
    description: string;
    features: string[];
    images: string[];
    variants: Array<{
      id: string;
      size: string;
      price: number;
      originalPrice: number;
      stock: number;
      weight: number;
    }>;
  }> = [];

  try {
    const dbProducts = await prisma.product.findMany({
      where: { ativo: true },
      include: {
        variants: {
          where: { ativo: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    catalog = dbProducts
      .filter((p) => p.variants.length > 0 && !isProdutoExcluidoDoFeed(p.name, p.slug))
      .map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        description: p.description,
        features: Array.isArray(p.features) ? p.features : [],
        images: Array.isArray(p.images) ? p.images : [],
        variants: p.variants.map((v) => ({
          id: v.id,
          size: v.size,
          price: Number(v.price),
          originalPrice: Number(v.originalPrice ?? v.price),
          stock: Number(v.stock ?? 0),
          weight: Number(v.weight ?? 0),
        })),
      }));
  } catch (error) {
    console.error('Erro ao consultar produtos no banco para o feed XML:', error);
  }

  // Fallback apenas se o banco estiver vazio ou indisponível
  if (catalog.length === 0) {
    catalog = fallbackProducts
      .filter((p) => !isProdutoExcluidoDoFeed(p.name, p.slug))
      .map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      description: p.description,
      features: p.features || [],
      images: p.images || [],
      variants: p.variants.map((v) => ({
        id: v.id,
        size: v.size,
        price: Number(v.price),
        originalPrice: Number(v.originalPrice ?? v.price),
        stock: Number(v.stock ?? 0),
        weight: Number(v.weight ?? 0),
      })),
    }));
  }

  const itemsXml: string[] = [];

  for (const prod of catalog) {
    const mainImage = toAbsoluteUrl(prod.images[0] || '/images/products/substrato-rico.jpg');
    const extraImages = prod.images.slice(1, 10).map(toAbsoluteUrl);
    const productType = PRODUCT_TYPE_MAP[prod.category] || 'Casa e Jardim > Jardinagem';
    const baseDesc = prod.features.length > 0
      ? `${prod.description} Destaques: ${prod.features.join('; ')}.`
      : prod.description;
    const cleanDesc = baseDesc.replace(/\s+/g, ' ').trim().slice(0, 5000);

    for (const v of prod.variants) {
      const price = Number(v.price);
      if (!Number.isFinite(price) || price <= 0) continue;

      const origPrice = Number(v.originalPrice);
      const hasDiscount = Number.isFinite(origPrice) && origPrice > price;
      const availability = v.stock > 0 ? 'in_stock' : 'out_of_stock';
      const hasBrandInName = /bioflow/i.test(prod.name);
      const brandedName = hasBrandInName ? prod.name : `${prod.name} BIOFLOW`;
      const title = `${brandedName} - ${v.size}`.replace(/\s+/g, ' ').trim().slice(0, 150);

      const extraImagesXml = extraImages
        .map((url) => `      <g:additional_image_link>${escapeXml(url)}</g:additional_image_link>`)
        .join('\n');

      itemsXml.push(`    <item>
      <g:id>${escapeXml(v.id)}</g:id>
      <g:item_group_id>${escapeXml(prod.id)}</g:item_group_id>
      <g:title>${escapeXml(title)}</g:title>
      <g:description>${escapeXml(cleanDesc)}</g:description>
      <g:link>${escapeXml(`${BASE_URL}/produto/${prod.id}`)}</g:link>
      <g:image_link>${escapeXml(mainImage)}</g:image_link>${extraImagesXml ? `\n${extraImagesXml}` : ''}
      <g:availability>${availability}</g:availability>
      <g:price>${(hasDiscount ? origPrice : price).toFixed(2)} BRL</g:price>${hasDiscount ? `\n      <g:sale_price>${price.toFixed(2)} BRL</g:sale_price>` : ''}
      <g:brand>BIOFLOW</g:brand>
      <g:condition>new</g:condition>
      <g:identifier_exists>no</g:identifier_exists>
      <g:size>${escapeXml(v.size)}</g:size>
      <g:shipping_weight>${escapeXml(formatWeightKg(v.weight))}</g:shipping_weight>
      <g:google_product_category>536</g:google_product_category>
      <g:product_type>${escapeXml(productType)}</g:product_type>
      <g:custom_label_0>${escapeXml(prod.category)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(getPriceBucketLabel(price))}</g:custom_label_1>
      <g:custom_label_2>${hasDiscount ? 'promocao' : 'preco-cheio'}</g:custom_label_2>
    </item>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>BIOFLOW Orgânicos</title>
    <link>${escapeXml(BASE_URL)}</link>
    <description>Feed oficial de produtos BIOFLOW Orgânicos para o Google Merchant Center</description>
${itemsXml.join('\n')}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      'Vary': 'Authorization',
    },
  });
}
