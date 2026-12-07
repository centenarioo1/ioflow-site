import React from 'react';
import type { Metadata } from 'next';
import BlogClientView from './BlogClientView';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Blog & Enciclopédia de Substratos e Cultivo',
  description:
    'Guias técnicos de cultivo orgânico, solo vivo, fibra de coco e perlita com protocolo de fertirrigação de 16 semanas em µS/cm.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog & Enciclopédia de Substratos | BIOFLOW',
    description:
      'Compare fibra de coco & perlita, substrato rico em húmus e super solo vivo com dosagens semanais.',
    url: '/blog',
    type: 'website',
  },
};

export default function BlogPage() {
  return (
    <>
      <BlogClientView />
      <WhatsAppButton />
    </>
  );
}
