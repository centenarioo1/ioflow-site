// app/guia-cultivo/page.tsx
'use client';

import React, { useState } from 'react';
import { 
  Sprout, 
  Droplets, 
  Activity, 
  Layers, 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TrustBar from '@/components/TrustBar';
import WhatsAppButton from '@/components/WhatsAppButton';

type TipoSubstrato = 'coco-mix' | 'biomix' | 'super-solo';

interface LinhaCronograma {
  semana: string;
  fase: string;
  bioStart: string;
  bioGreen: string;
  bioPotassium: string;
  condutividadeCoco: string;
  condutividadeBioMix: string;
  condutividadeSuperSolo: string;
}

const TABELA_GUIACULTIVO: LinhaCronograma[] = [
  {
    semana: 'Semana 1',
    fase: 'Mudas / Germinação',
    bioStart: '20 ml/L',
    bioGreen: '-',
    bioPotassium: '-',
    condutividadeCoco: '600 – 800 µS/cm',
    condutividadeBioMix: '500 – 700 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
  },
  {
    semana: 'Semana 2',
    fase: 'Enraizamento Pleno',
    bioStart: '20 ml/L',
    bioGreen: '10 – 20 ml/L',
    bioPotassium: '-',
    condutividadeCoco: '800 – 1000 µS/cm',
    condutividadeBioMix: '700 – 900 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
  },
  {
    semana: 'Semana 3',
    fase: 'Vegetativo Pleno',
    bioStart: '-',
    bioGreen: '30 – 40 ml/L',
    bioPotassium: '-',
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm (0-10ml)',
  },
  {
    semana: 'Semana 4',
    fase: 'Vegetativo Final & Pré-Flora',
    bioStart: '10 ml/L (reforço)',
    bioGreen: '30 – 40 ml/L',
    bioPotassium: '-',
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm (0-10ml)',
  },
  {
    semana: 'Semana 5',
    fase: 'Início de Floração',
    bioStart: '-',
    bioGreen: '10 ml/L',
    bioPotassium: '40 ml/L',
    condutividadeCoco: '1800 µS/cm',
    condutividadeBioMix: '1600 µS/cm',
    condutividadeSuperSolo: '800 – 1200 µS/cm',
  },
  {
    semana: 'Semana 6 - 9',
    fase: 'Floração Plena & Engorda',
    bioStart: '-',
    bioGreen: '-',
    bioPotassium: '40 – 50 ml/L',
    condutividadeCoco: '1800 – 2200 µS/cm',
    condutividadeBioMix: '1600 – 2000 µS/cm',
    condutividadeSuperSolo: '1200 – 1600 µS/cm',
  },
  {
    semana: 'Semana 10',
    fase: 'Maturação Floral',
    bioStart: '-',
    bioGreen: '-',
    bioPotassium: '20 ml/L',
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
  },
  {
    semana: 'Semana 11 - 12',
    fase: 'Flush & Colheita',
    bioStart: '-',
    bioGreen: '-',
    bioPotassium: '-',
    condutividadeCoco: '< 200 µS/cm (Água Pura)',
    condutividadeBioMix: '< 200 µS/cm (Água Pura)',
    condutividadeSuperSolo: '< 200 µS/cm (Água Pura)',
  }
];

export default function GuiaCultivoPage() {
  const [substratoAtivo, setSubstratoAtivo] = useState<TipoSubstrato>('coco-mix');

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f7f3ed', minHeight: '100vh' }}>
      <SiteHeader />

      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg, #0d2410 0%, #153818 100%)', color: 'white', padding: '90px 24px 50px', textAlign: 'center', marginTop: 64 }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212,168,67,0.2)', padding: '6px 14px', borderRadius: 999, color: '#d4a843', fontWeight: 800, fontSize: 12, marginBottom: 14 }}>
            <BookOpen size={16} /> GUIA TÉCNICO OFICIAL DE CULTIVO
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 900, color: 'white', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
            Protocolo de Nutrição & Rega BIOFLOW®
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', margin: 0, lineHeight: 1.6 }}>
            Aprenda a aplicar as dosagens de Bio-Start®, Bio-Green® e Bio-Potassium® em microsiemens por centímetro (µS/cm) de acordo com o seu substrato.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '50px 24px 80px' }}>

        {/* SELETOR DE SUBSTRATO */}
        <div style={{ background: '#ffffff', borderRadius: 16, padding: 24, border: '1px solid #eae5db', marginBottom: 32 }}>
          <h3 style={{ fontSize: 16, fontWeight: 900, color: '#132e13', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={18} color=#22c55e /> Selecione o Substrato para Ver a Tabela Dedicada:
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {[
              { id: 'coco-mix', nome: 'BIOFLOW Coco Mix (100% Inerte)', desc: '100% Fertirrigado • 600 a 2200 µS/cm' },
              { id: 'biomix', nome: 'Substrato BioMix Rico em Húmus', desc: '1x a cada 2 regas • 500 a 2000 µS/cm' },
              { id: 'super-solo', nome: 'Super Solo Completo (Living Soil)', desc: 'Pouca veg / Dose cheia flora • 300 a 1600 µS/cm' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setSubstratoAtivo(s.id as TipoSubstrato)}
                style={{
                  padding: '14px 18px',
                  borderRadius: 12,
                  textAlign: 'left',
                  border: substratoAtivo === s.id ? '2px solid #22c55e' : '1px solid #eae5db',
                  background: substratoAtivo === s.id ? '#0d2410' : '#f8f6f0',
                  color: substratoAtivo === s.id ? '#ffffff' : '#132e13',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ fontWeight: 900, fontSize: 14, color: substratoAtivo === s.id ? '#22c55e' : '#132e13' }}>{s.nome}</div>
                <div style={{ fontSize: 11.5, opacity: 0.8, marginTop: 4 }}>{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* TABELA DEDICADA */}
        <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #eae5db', padding: 28, overflowX: 'auto', marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: '#132e13', margin: 0 }}>
              Tabela de Aplicação Semanal — {substratoAtivo === 'coco-mix' ? 'BIOFLOW Coco Mix (100% Inerte)' : (substratoAtivo === 'biomix' ? 'Substrato BioMix Rico em Húmus' : 'Super Solo Completo')}
            </h3>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#0d2410', color: '#ffffff' }}>
                <th style={{ padding: '12px 14px', borderRadius: '8px 0 0 8px' }}>Semana</th>
                <th style={{ padding: '12px 14px' }}>Fase do Ciclo</th>
                <th style={{ padding: '12px 14px', color: '#60a5fa' }}>Bio-Start®</th>
                <th style={{ padding: '12px 14px', color: '#4ade80' }}>Bio-Green®</th>
                <th style={{ padding: '12px 14px', color: '#facc15' }}>Bio-Potassium®</th>
                <th style={{ padding: '12px 14px', borderRadius: '0 8px 8px 0', color: '#d4a843' }}>Condutividade (µS/cm)</th>
              </tr>
            </thead>
            <tbody>
              {TABELA_GUIACULTIVO.map((row, idx) => {
                let ecVal = row.condutividadeCoco;
                let bgDose = row.bioGreen;
                if (substratoAtivo === 'biomix') {
                  ecVal = row.condutividadeBioMix;
                  bgDose = row.bioGreen === '30 – 40 ml/L' ? '30 – 40 ml/L' : row.bioGreen;
                } else if (substratoAtivo === 'super-solo') {
                  ecVal = row.condutividadeSuperSolo;
                  bgDose = row.bioGreen.includes('30') ? '0 – 10 ml/L (Reduzido)' : row.bioGreen;
                }

                return (
                  <tr key={idx} style={{ borderBottom: '1px solid #eae5db', background: idx % 2 === 0 ? '#ffffff' : '#faf8f5' }}>
                    <td style={{ padding: '12px 14px', fontWeight: 800, color: '#132e13' }}>{row.semana}</td>
                    <td style={{ padding: '12px 14px', color: '#4b5563' }}>{row.fase}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 700, color: '#2563eb' }}>{row.bioStart}</td>
                    <td style={{ padding: '12px 14px', fontWeight 700, color: '#16a34a' }}>{bgDose}</td>
                    <td style={{ padding: '12px 14px', fontWeight 700, color: '#ca8a04' }}>{row.bioPotassium}</td>
                    <td style={{ padding: '12px 14px', fontWeight: 800, color: '#0d2410' }}>{ecVal}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </div>

      <TrustBar />
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
