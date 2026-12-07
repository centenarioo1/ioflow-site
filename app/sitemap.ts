// app/sitemap.ts
import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { products as fallbackProducts } from '@/lib/products';

export const revalidate = 3600;

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');

const STATIC_ROUTES = [
  '',
  '/produtos',
  '/kits-personalizados',
  '/calculadora',
  '/calculadora-led-espacamento',
  '/guia-cultivo',
  '/blog',
  '/faq',
  '/sobre',
  '/contato',
  '/politica-frete',
  '/politica-troca',
  '/politica-privacidade',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));

  let productEntries: MetadataRoute.Sitemap = [];

  try {
    const dbProducts = await prisma.product.findMany({
      where: { ativo: true },
      select: { id: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    });

    if (dbProducts.length > 0) {
      productEntries = dbProducts.map((prod) => ({
        url: `${BASE_URL}/produto/${prod.id}`,
        lastModified: prod.updatedAt,
      }));
    }
  } catch (err) {
    console.warn('[Sitemap] Falha ao consultar produtos no banco, usando catálogo estático:', err);
  }

  if (productEntries.length === 0) {
    productEntries = fallbackProducts.map((prod) => ({
      url: `${BASE_URL}/produto/${prod.id}`,
    }));
  }

  return [...staticEntries, ...productEntries];
}
