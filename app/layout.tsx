// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://biofloworganicos.com.br').replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'BIOFLOW® | Substratos & Nutrição Vegetal',
    template: '%s | BIOFLOW',
  },
  description:
    'Substratos aerados, nutrientes líquidos organominerais com EM1 e adubos orgânicos de alta performance para solo vivo e hidroponia.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: BASE_URL,
    siteName: 'BIOFLOW Orgânicos',
    title: 'BIOFLOW® | Substratos & Nutrição Vegetal',
    description:
      'Substratos aerados, nutrientes líquidos organominerais com EM1 e adubos orgânicos de alta performance para solo vivo e hidroponia.',
    images: [
      {
        url: `${BASE_URL}/images/hero-bioflow-hachurado.png`,
        width: 1200,
        height: 630,
        alt: 'BIOFLOW Nutrição Organomineral de Precisão',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BIOFLOW® | Substratos & Nutrição Vegetal',
    description:
      'Substratos aerados, nutrientes líquidos organominerais com EM1 e adubos orgânicos de alta performance.',
    images: [`${BASE_URL}/images/hero-bioflow-hachurado.png`],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'BIOFLOW Orgânicos',
  url: BASE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/images/selo-organomineral-hachurado.png`,
  },
  email: 'vendas@biofloworganicos.com.br',
  description:
    'Nutrição organomineral de precisão, biologia ativa com EM1 e substratos calibrados para horticultura intensiva, solo vivo e hidroponia.',
  areaServed: 'BR',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'BIOFLOW Orgânicos',
  inLanguage: 'pt-BR',
  publisher: {
    '@id': `${BASE_URL}/#organization`,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/produtos?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Tag do Google (GTM-W45RBS88) */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W45RBS88"
        />
        {/* Tag do Google Ads (AW-18619028518) — cole abaixo o src do gtag.js copiado do Google Ads */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=AW-18619028518"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18619028518');
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, '\\u003c'),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c'),
          }}
        />
        {children}
      </body>
    </html>
  );
}