// app/guia-cultivo/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Droplets, 
  Activity, 
  ShieldCheck, 
  Sprout, 
  Leaf, 
  Sparkles, 
  Layers, 
  HelpCircle,
  Zap,
  Info
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppButton from '@/components/WhatsAppButton';

type TipoSubstrato = 'inerte' | 'rico-humus' | 'super-solo';

interface LinhaNutricao {
  semanaNum: number;
  fase: string;
  semana: string;
  bioStart: string;
  bioGreen: string;
  bioPotassium: string;
  usCmAlvo: string;
  phAlvo: string;
  observacao: string;
}

const TABELAS_POR_SUBSTRATO: Record<TipoSubstrato, {
  nome: string;
  subtitulo: string;
  descricaoManejo: string;
  badge: { bg: string; color: string; border: string };
  linhas: LinhaNutricao[];
}> = {
  inerte: {
    nome: '1. Substrato Inerte / Hidroponia Passiva (Coco Mix 50/50)',
    subtitulo: '50% Fibra de Coco + 50% Perlita (Sem carga salina nativa)',
    descricaoManejo: 'Por ser 100% inerte, a planta depende integralmente da fertirrigação no cronograma de 16 semanas. As doses entram em carga nominal para suprir o metabolismo do cultivo.',
    badge: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', border: 'rgba(59, 130, 246, 0.3)' },
    linhas: [
      { semanaNum: 1, fase: 'Germinação / Estacas', semana: 'Semana 1', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '400 - 600 µS/cm', phAlvo: '5.8 - 6.0', observacao: 'Indução radicular suave.' },
      { semanaNum: 2, fase: 'Enraizamento Inicial', semana: 'Semana 2', bioStart: '20 mL/L', bioGreen: '10 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '5.8 - 6.1', observacao: 'Arranque de cabeleira radicular.' },
      { semanaNum: 3, fase: 'Vegetativo Inicial', semana: 'Semana 3', bioStart: '40 mL/L', bioGreen: '20 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1000 - 1200 µS/cm', phAlvo: '6.0 - 6.2', observacao: 'Expansão de biomassa foliar.' },
      { semanaNum: 4, fase: 'Vegetativo Pleno', semana: 'Semana 4', bioStart: '40 mL/L', bioGreen: '40 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.0 - 6.2', observacao: 'Pico vegetativo e fotossíntese.' },
      { semanaNum: 5, fase: 'Expansão Estrutural', semana: 'Semana 5', bioStart: '20 mL/L', bioGreen: '40 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1400 - 1600 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Galhamento e caules firmes.' },
      { semanaNum: 6, fase: 'Pré-Transição Floral', semana: 'Semana 6', bioStart: '20 mL/L', bioGreen: '40 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1400 - 1600 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Preparação para virada do ciclo.' },
      { semanaNum: 7, fase: 'Transição / Indução', semana: 'Semana 7', bioStart: '10 mL/L', bioGreen: '20 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Alongamento de internós.' },
      { semanaNum: 8, fase: 'Início dos Pistilos', semana: 'Semana 8', bioStart: '10 mL/L', bioGreen: '10 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1000 - 1200 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Primeiros cálices aparentes.' },
      { semanaNum: 9, fase: 'Floração Inicial', semana: 'Semana 9', bioStart: '10 mL/L', bioGreen: '10 mL/L', bioPotassium: '20 mL/L', usCmAlvo: '1400 - 1600 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Introdução do Bio-Potassium®.' },
      { semanaNum: 10, fase: 'Formação de Botões', semana: 'Semana 10', bioStart: '10 mL/L', bioGreen: '5 mL/L', bioPotassium: '40 mL/L', usCmAlvo: '1600 - 1800 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Densidade inicial de flores.' },
      { semanaNum: 11, fase: 'Floração Plena', semana: 'Semana 11', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1800 - 2000 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Carga alta de Potássio e PK.' },
      { semanaNum: 12, fase: 'Engorda de Flores', semana: 'Semana 12', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1800 - 2000 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Sustentação de volume floral.' },
      { semanaNum: 13, fase: 'Pico de Engorda', semana: 'Semana 13', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '80 mL/L', usCmAlvo: '2000 - 2200 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Dose máxima para resina e peso.' },
      { semanaNum: 14, fase: 'Maturação / Flush', semana: 'Semana 14', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '200 - 400 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Início da lavagem de raízes.' },
      { semanaNum: 15, fase: 'Flush Final', semana: 'Semana 15', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '< 300 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Consumo de reservas foliares.' },
      { semanaNum: 16, fase: 'Colheita', semana: 'Semana 16', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: 'Água Pura', phAlvo: '6.0 - 6.3', observacao: 'Planta limpa e pronta para o corte.' }
    ]
  },
  'rico-humus': {
    nome: '2. Substrato Rico em Húmus (BioMix + 20% Húmus)',
    subtitulo: 'Turfa + Perlita + Casca de Arroz Carbonizada + Húmus de Minhoca',
    descricaoManejo: 'Substrato aerado com reservatório biológico. Aplica-se o desconto de -5 mL/L no Bio-Green® no vegetativo, intercalando regas com água pura desclorada.',
    badge: { bg: 'rgba(34, 197, 94, 0.15)', color: '#16a34a', border: 'rgba(34, 197, 94, 0.3)' },
    linhas: [
      { semanaNum: 1, fase: 'Germinação / Estacas', semana: 'Semana 1', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '300 - 500 µS/cm', phAlvo: '6.0 - 6.2', observacao: 'Indução radicular com acidez suave.' },
      { semanaNum: 2, fase: 'Enraizamento Inicial', semana: 'Semana 2', bioStart: '20 mL/L', bioGreen: '5 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '500 - 700 µS/cm', phAlvo: '6.0 - 6.3', observacao: 'Reforço leve com húmus nativo.' },
      { semanaNum: 3, fase: 'Vegetativo Inicial', semana: 'Semana 3', bioStart: '40 mL/L', bioGreen: '15 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '800 - 1000 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Desconto de -5mL no Bio-Green®.' },
      { semanaNum: 4, fase: 'Vegetativo Pleno', semana: 'Semana 4', bioStart: '40 mL/L', bioGreen: '35 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1000 - 1200 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Carga de 35 mL/L no vegetativo.' },
      { semanaNum: 5, fase: 'Expansão Estrutural', semana: 'Semana 5', bioStart: '20 mL/L', bioGreen: '35 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Sustentação de galhos.' },
      { semanaNum: 6, fase: 'Pré-Transição Floral', semana: 'Semana 6', bioStart: '20 mL/L', bioGreen: '35 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Preparação para fotoperíodo.' },
      { semanaNum: 7, fase: 'Transição / Indução', semana: 'Semana 7', bioStart: '10 mL/L', bioGreen: '15 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '1000 - 1200 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Redução gradativa de nitrogênio.' },
      { semanaNum: 8, fase: 'Início dos Pistilos', semana: 'Semana 8', bioStart: '10 mL/L', bioGreen: '5 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '800 - 1000 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Primeira formação de flores.' },
      { semanaNum: 9, fase: 'Floração Inicial', semana: 'Semana 9', bioStart: '10 mL/L', bioGreen: '5 mL/L', bioPotassium: '20 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Introdução do Bio-Potassium®.' },
      { semanaNum: 10, fase: 'Formação de Botões', semana: 'Semana 10', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '40 mL/L', usCmAlvo: '1400 - 1600 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Aporte de 40 mL/L na floração.' },
      { semanaNum: 11, fase: 'Floração Plena', semana: 'Semana 11', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1600 - 1800 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Expansão de cálices florais.' },
      { semanaNum: 12, fase: 'Engorda de Flores', semana: 'Semana 12', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1600 - 1800 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Manutenção de carga pesada PK.' },
      { semanaNum: 13, fase: 'Pico de Engorda', semana: 'Semana 13', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '80 mL/L', usCmAlvo: '1800 - 2000 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Pico de 80 mL/L de Potássio.' },
      { semanaNum: 14, fase: 'Maturação / Flush', semana: 'Semana 14', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '200 - 400 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Rega com água limpa desclorada.' },
      { semanaNum: 15, fase: 'Flush Final', semana: 'Semana 15', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '< 300 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Consumo do nitrogênio foliar.' },
      { semanaNum: 16, fase: 'Colheita', semana: 'Semana 16', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: 'Água Pura', phAlvo: '6.2 - 6.5', observacao: 'Colheita limpa e aromática.' }
    ]
  },
  'super-solo': {
    nome: '3. Super Solo Completo / Living Soil',
    subtitulo: 'Base BioMix + Húmus + Esterco Compostado + Torta de Mamona + Biochar',
    descricaoManejo: 'Solo vivo pré-nutrido de liberação lenta. Aplica-se desconto de -10 mL/L no Bio-Green® no vegetativo. Na floração entra com carga cheia de Bio-Potassium® para o pico de engorda.',
    badge: { bg: 'rgba(212, 168, 67, 0.15)', color: '#d4a843', border: 'rgba(212, 168, 67, 0.3)' },
    linhas: [
      { semanaNum: 1, fase: 'Germinação / Estacas', semana: 'Semana 1', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '300 - 500 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Ancoragem inicial sem salinizar.' },
      { semanaNum: 2, fase: 'Enraizamento Inicial', semana: 'Semana 2', bioStart: '20 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '300 - 500 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'O solo já atende a vegetação.' },
      { semanaNum: 3, fase: 'Vegetativo Inicial', semana: 'Semana 3', bioStart: '40 mL/L', bioGreen: '10 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '400 - 600 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Desconto de -10mL no Bio-Green®.' },
      { semanaNum: 4, fase: 'Vegetativo Pleno', semana: 'Semana 4', bioStart: '40 mL/L', bioGreen: '30 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Suplementação de 30 mL/L.' },
      { semanaNum: 5, fase: 'Expansão Estrutural', semana: 'Semana 5', bioStart: '20 mL/L', bioGreen: '30 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Manutenção estrutural suave.' },
      { semanaNum: 6, fase: 'Pré-Transição Floral', semana: 'Semana 6', bioStart: '20 mL/L', bioGreen: '30 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Ajuste de fotoperíodo.' },
      { semanaNum: 7, fase: 'Transição / Indução', semana: 'Semana 7', bioStart: '10 mL/L', bioGreen: '10 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Redução gradativa da calda.' },
      { semanaNum: 8, fase: 'Início dos Pistilos', semana: 'Semana 8', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '600 - 800 µS/cm', phAlvo: '6.2 - 6.8', observacao: 'Primeiras pré-flores.' },
      { semanaNum: 9, fase: 'Floração Inicial', semana: 'Semana 9', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '20 mL/L', usCmAlvo: '800 - 1000 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Aporte de 20 mL/L Bio-Potassium®.' },
      { semanaNum: 10, fase: 'Formação de Botões', semana: 'Semana 10', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '40 mL/L', usCmAlvo: '1000 - 1200 µS/cm', phAlvo: '6.3 - 6.8', observacao: 'Reforço de 40 mL/L em floração.' },
      { semanaNum: 11, fase: 'Floração Plena', semana: 'Semana 11', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.5 - 6.8', observacao: 'Carga de 60 mL/L de Potássio.' },
      { semanaNum: 12, fase: 'Engorda de Flores', semana: 'Semana 12', bioStart: '10 mL/L', bioGreen: '0 mL/L', bioPotassium: '60 mL/L', usCmAlvo: '1200 - 1400 µS/cm', phAlvo: '6.5 - 6.8', observacao: 'Densidade máxima de botões.' },
      { semanaNum: 13, fase: 'Pico de Engorda', semana: 'Semana 13', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '80 mL/L', usCmAlvo: '1400 - 1600 µS/cm', phAlvo: '6.5 - 6.8', observacao: 'Pico de 80 mL/L para terpenos.' },
      { semanaNum: 14, fase: 'Maturação / Flush', semana: 'Semana 14', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '200 - 400 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Lavagem suave com água pura.' },
      { semanaNum: 15, fase: 'Flush Final', semana: 'Semana 15', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: '< 300 µS/cm', phAlvo: '6.2 - 6.5', observacao: 'Limpeza de sais minerais.' },
      { semanaNum: 16, fase: 'Colheita', semana: 'Semana 16', bioStart: '0 mL/L', bioGreen: '0 mL/L', bioPotassium: '0 mL/L', usCmAlvo: 'Água Pura', phAlvo: '6.2 - 6.5', observacao: 'Colheita em pico de maturidade.' }
    ]
  }
};

export default function GuiaCultivoPage() {
  const [substratoAtivo, setSubstratoAtivo] = useState<TipoSubstrato>('inerte');
  const tabelaAtual = TABELAS_POR_SUBSTRATO[substratoAtivo];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f7f3ed', minHeight: '100vh', color: '#1a1a1a' }}>
      <SiteHeader />

      <div style={{ background: 'linear-gradient(135deg, #07150a 0%, #0d2410 100%)', color: 'white', padding: '80px 24px 50px', textAlign: 'center', marginTop: 64 }}>
        <div style={{ maxWidth: 740, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)', padding: '6px 14px', borderRadius: 999, color: '#d4a843', fontWeight: 800, fontSize: 12, marginBottom: 14 }}>
            <Sparkles size={14} color="#d4a843" /> MANUAL TÉCNICO DE FERTIRRIGAÇÃO — 16 SEMANAS
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: 'white', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
            Guia de Cultivo BIOFLOW®
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: 0 }}>
            Selecione o meio de cultivo e acompanhe as dosagens semanais de Bio-Start®, Bio-Green® e Bio-Potassium® em µS/cm.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1150, margin: '0 auto', padding: '40px 20px 80px' }}>

        {/* SELETOR DE SUBSTRATO */}
        <div style={{ background: '#ffffff', borderRadius: 16, padding: 24, border: '1px solid #eae5db', marginBottom: 32 }}>
          <h3 style={{ fontSize: 16, fontWeight: 900, color: '#132e13', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={18} color="#22c55e" /> Selecione o Substrato de Cultivo:
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            {(['inerte', 'rico-humus', 'super-solo'] as TipoSubstrato[]).map((tipo) => {
              const info = TABELAS_POR_SUBSTRATO[tipo];
              const ativo = substratoAtivo === tipo;
              return (
                <button
                  key={tipo}
                  onClick={() => setSubstratoAtivo(tipo)}
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    border: ativo ? `2px solid ${info.badge.color}` : '1px solid #eae5db',
                    background: ativo ? info.badge.bg : '#faf8f5',
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 900, color: info.badge.color, textTransform: 'uppercase', marginBottom: 4 }}>
                      {info.nome.split(' (')[0]}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#132e13', marginBottom: 4 }}>
                      {info.subtitulo}
                    </div>
                  </div>
                  {ativo && <ShieldCheck size={16} color={info.badge.color} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* DETALHAMENTO DA TABELA */}
        <div style={{ background: '#ffffff', borderRadius: 16, padding: 28, border: '1px solid #eae5db', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
          
          <div style={{ marginBottom: 24, borderBottom: '1px solid #eae5db', paddingBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 900, color: tabelaAtual.badge.color, textTransform: 'uppercase', background: tabelaAtual.badge.bg, padding: '4px 10px', borderRadius: 999, border: `1px solid ${tabelaAtual.badge.border}` }}>
              {tabelaAtual.nome}
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: '#132e13', margin: '10px 0 6px' }}>
              Cronograma Oficial de 16 Semanas
            </h2>
            <p style={{ fontSize: 13.5, color: '#6d6251', margin: 0, lineHeight: 1.5 }}>
              {tabelaAtual.descricaoManejo}
            </p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#0d2410', color: '#ffffff' }}>
                  <th style={{ padding: '14px 16px', borderRadius: '8px 0 0 0' }}>Semana</th>
                  <th style={{ padding: '14px 16px' }}>Fase</th>
                  <th style={{ padding: '14px 16px', color: '#4ade80' }}>Bio-Start®</th>
                  <th style={{ padding: '14px 16px', color: '#60a5fa' }}>Bio-Green®</th>
                  <th style={{ padding: '14px 16px', color: '#facc15' }}>Bio-Potassium®</th>
                  <th style={{ padding: '14px 16px', color: '#38bdf8' }}>µS/cm Alvo</th>
                  <th style={{ padding: '14px 16px' }}>pH Alvo</th>
                  <th style={{ padding: '14px 16px', borderRadius: '0 8px 0 0' }}>Manejo Recomendado</th>
                </tr>
              </thead>
              <tbody>
                {tabelaAtual.linhas.map((linha, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#ffffff' : '#faf8f5' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 900, color: '#0d2410' }}>{linha.semana}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#374151' }}>{linha.fase}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#16a34a' }}>{linha.bioStart}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#2563eb' }}>{linha.bioGreen}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#b45309' }}>{linha.bioPotassium}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 900, color: '#0284c7', background: 'rgba(2,132,199,0.05)' }}>
                      {linha.usCmAlvo}
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#374151' }}>{linha.phAlvo}</td>
                    <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: 12 }}>{linha.observacao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ padding: '16px 24px', background: '#faf8f5', borderTop: '1px solid #e7e2d6', fontSize: 12, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Info size={16} color="#16a34a" />
            <span>
              <strong>Dica de Medição:</strong> Meça a condutividade da sua água base antes de adicionar os fertilizantes. Se a água da torneira tiver ~200 µS/cm, some esse valor à meta final.
            </span>
          </div>

        </div>

      </div>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
