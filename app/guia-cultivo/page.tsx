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
  fase: string;
  semana: string;
  bioStart: string;
  bioGreen: string;
  bioBloom: string;
  bioEM1: string;
  bioMelaco: string;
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
    subtitulo: '50% Fibra de Coco + 50% Perlita (Sem carga nutricional nativa)',
    descricaoManejo: 'Por ser 100% inerte, a planta depende integralmente da fertirrigação em todas as regas. As doses das bombonas entram em carga cheia para suprir o metabolismo acelerado.',
    badge: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', border: 'rgba(59, 130, 246, 0.3)' },
    linhas: [
      {
        fase: 'Muda / Enraizamento',
        semana: 'Semana 1',
        bioStart: '2.0 ml/L',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '600 - 800 µS/cm',
        phAlvo: '5.8 - 6.0',
        observacao: 'Inoculação microbiológica e arranque radicular inicial.'
      },
      {
        fase: 'Vegetativo Inicial',
        semana: 'Semana 2',
        bioStart: '2.0 ml/L',
        bioGreen: '2.0 ml/L',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '1000 - 1200 µS/cm',
        phAlvo: '5.8 - 6.1',
        observacao: 'Desenvolvimento das primeiras folhas verdadeiras e estrutura.'
      },
      {
        fase: 'Vegetativo Pleno',
        semana: 'Semana 3-4',
        bioStart: '1.0 ml/L',
        bioGreen: '4.0 ml/L',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '1200 - 1400 µS/cm',
        phAlvo: '6.0 - 6.2',
        observacao: 'Carga máxima de Nitrogênio e Magnésio para expansão foliar.'
      },
      {
        fase: 'Transição / Pré-Flora',
        semana: 'Semana 5',
        bioStart: '-',
        bioGreen: '2.0 ml/L',
        bioBloom: '2.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '1400 - 1600 µS/cm',
        phAlvo: '6.0 - 6.3',
        observacao: 'Alongamento dos nós e preparação para a formação dos pistilos.'
      },
      {
        fase: 'Floração Plena',
        semana: 'Semana 6-8',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '4.0 - 5.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '10 ml/L',
        usCmAlvo: '1800 - 2200 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Pico de Fósforo, Potássio e açúcares para engorda de flores.'
      },
      {
        fase: 'Maturação / Flush',
        semana: 'Semana 9-10',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '5 ml/L',
        bioMelaco: '-',
        usCmAlvo: '200 - 400 µS/cm',
        phAlvo: '6.0 - 6.3',
        observacao: 'Lavagem suave com água pura e EM-1 para consumir reservas.'
      }
    ]
  },
  rico-humus: {
    nome: '2. Solo Rico em Húmus (BioMix + 20-30% Bio-Humus)',
    subtitulo: 'Turfa + Perlita + Casca de Arroz Carbonizada + Húmus de Minhoca',
    descricaoManejo: 'Substrato aerado com reservatório biológico e nutrição orgânica moderada. Exige adubação de manutenção regular com as bombonas líquidas para manter a microbiota ativa.',
    badge: { bg: 'rgba(34, 197, 94, 0.15)', color: '#16a34a', border: 'rgba(34, 197, 94, 0.3)' },
    linhas: [
      {
        fase: 'Muda / Enraizamento',
        semana: 'Semana 1',
        bioStart: '1.0 - 2.0 ml/L',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '500 - 700 µS/cm',
        phAlvo: '6.0 - 6.2',
        observacao: 'Ancoragem radicular favorecida pela acidez suave do húmus.'
      },
      {
        fase: 'Vegetativo Inicial',
        semana: 'Semana 2',
        bioStart: '1.0 ml/L',
        bioGreen: '1.5 ml/L',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '800 - 1000 µS/cm',
        phAlvo: '6.0 - 6.3',
        observacao: 'Aproveitamento da carga orgânica do húmus com reforço do Veg.'
      },
      {
        fase: 'Vegetativo Pleno',
        semana: 'Semana 3-4',
        bioStart: '-',
        bioGreen: '3.0 ml/L',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '1000 - 1200 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Manutenção do viço verde e galhamento resistente.'
      },
      {
        fase: 'Transição / Pré-Flora',
        semana: 'Semana 5',
        bioStart: '-',
        bioGreen: '1.5 ml/L',
        bioBloom: '2.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '1200 - 1400 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Equilíbrio entre Nitrogênio e Potássio na indução floral.'
      },
      {
        fase: 'Floração Plena',
        semana: 'Semana 6-8',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '4.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '10 ml/L',
        usCmAlvo: '1600 - 2000 µS/cm',
        phAlvo: '6.3 - 6.8',
        observacao: 'Suplementação reforçada para engorda e densidade.'
      },
      {
        fase: 'Maturação / Flush',
        semana: 'Semana 9-10',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '5 ml/L',
        bioMelaco: '-',
        usCmAlvo: '200 - 400 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Regas finais com água pura limpa e desclorada.'
      }
    ]
  },
  'super-solo': {
    nome: '3. Super Solo Completo (Living Soil Orgânico)',
    subtitulo: 'Base BioMix + Húmus + Bokashi + Torta de Mamona + Biochar',
    descricaoManejo: 'Solo vivo de liberação lenta. NA VEGETAÇÃO exige dosagem drasticamente reduzida (0 a 1.0 ml/L) de adubo líquido. NA FLORAÇÃO exige carga de Bio-Potassium® para suportar a engorda.',
    badge: { bg: 'rgba(212, 168, 67, 0.15)', color: '#d4a843', border: 'rgba(212, 168, 67, 0.3)' },
    linhas: [
      {
        fase: 'Muda / Enraizamento',
        semana: 'Semana 1',
        bioStart: '1.0 ml/L',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '300 - 500 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Regas leves apenas com estimulante e microbiologia.'
      },
      {
        fase: 'Vegetativo Pleno',
        semana: 'Semana 2-4',
        bioStart: '-',
        bioGreen: '0 - 1.0 ml/L',
        bioBloom: '-',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '300 - 600 µS/cm',
        phAlvo: '6.2 - 6.8',
        observacao: 'O solo já nutre a planta. Aplicar líquido apenas se houver sinal de fome.'
      },
      {
        fase: 'Transição / Pré-Flora',
        semana: 'Semana 5',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '2.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '5 ml/L',
        usCmAlvo: '800 - 1200 µS/cm',
        phAlvo: '6.3 - 6.8',
        observacao: 'Aporte de Potássio líquido para acompanhar o consumo do solo.'
      },
      {
        fase: 'Floração Plena',
        semana: 'Semana 6-8',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '4.0 ml/L',
        bioEM1: '10 ml/L',
        bioMelaco: '10 ml/L',
        usCmAlvo: '1200 - 1600 µS/cm',
        phAlvo: '6.5 - 6.8',
        observacao: 'Adubação de floração em dose cheia para garantir peso e terpenos.'
      },
      {
        fase: 'Maturação Final',
        semana: 'Semana 9-10',
        bioStart: '-',
        bioGreen: '-',
        bioBloom: '-',
        bioEM1: '5 ml/L',
        bioMelaco: '-',
        usCmAlvo: '200 - 400 µS/cm',
        phAlvo: '6.2 - 6.5',
        observacao: 'Rega com água pura desclorada até a colheita.'
      }
    ]
  }
};

export default function GuiaCultivoPage() {
  const [substratoAtivo, setSubstratoAtivo] = useState<TipoSubstrato>('rico-humus');
  const tabelaAtual = TABELAS_POR_SUBSTRATO[substratoAtivo];

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f7f3ed', minHeight: '100vh', color: '#1a1a1a' }}>
      <SiteHeader />

      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg, #07150a 0%, #0d2410 100%)', color: 'white', padding: '80px 24px 50px', textAlign: 'center', marginTop: 64 }}>
        <div style={{ maxWidth: 740, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)', padding: '6px 14px', borderRadius: 999, color: '#d4a843', fontWeight: 800, fontSize: 12, marginBottom: 14 }}>
            <Sparkles size={14} color="#d4a843" /> TABELAS TÉCNICAS E PROTOCOLOS DE FERTIRRIGAÇÃO
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: 'white', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
            Guia de Cultivo BIOFLOW®
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: 0 }}>
            Selecione o seu meio de cultivo e acompanhe o protocolo exato de dosagens por fase em µS/cm.
          </p>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px 80px' }}>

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

        {/* TABELA DEDICADA */}
        <div style={{ background: '#ffffff', borderRadius: 16, padding: 28, border: '1px solid #eae5db', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
          
          <div style={{ marginBottom: 24, borderBottom: '1px solid #eae5db', paddingBottom: 16 }}>
            <span style={{ fontSize: 11, fontWeight: 900, color: tabelaAtual.badge.color, textTransform: 'uppercase', background: tabelaAtual.badge.bg, padding: '4px 10px', borderRadius: 999, border: `1px solid ${tabelaAtual.badge.border}` }}>
              {tabelaAtual.nome}
            </span>
            <h2 style={{ fontSize: 22, fontWeight: 900, color: '#132e13', margin: '10px 0 6px' }}>
              Cronograma de Fertirrigação
            </h2>
            <p style={{ fontSize: 13.5, color: '#6d6251', margin: 0, lineHeight: 1.5 }}>
              {tabelaAtual.descricaoManejo}
            </p>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#0d2410', color: '#ffffff' }}>
                  <th style={{ padding: '12px 14px', borderRadius: '8px 0 0 0' }}>Fase / Semana</th>
                  <th style={{ padding: '12px 14px' }}>Bio-Start®</th>
                  <th style={{ padding: '12px 14px' }}>Bio-Green®</th>
                  <th style={{ padding: '12px 14px' }}>Bio-Potassium®</th>
                  <th style={{ padding: '12px 14px' }}>Condutividade (µS/cm)</th>
                  <th style={{ padding: '12px 14px' }}>pH Alvo</th>
                  <th style={{ padding: '12px 14px', borderRadius: '0 8px 0 0' }}>Manejo Recomendado</th>
                </tr>
              </thead>
              <tbody>
                {tabelaAtual.linhas.map((linha, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #eae5db', background: i % 2 === 0 ? '#ffffff' : '#faf8f5' }}>
                    <td style={{ padding: '14px', fontWeight: 800, color: '#132e13' }}>
                      {linha.fase}<br />
                      <span style={{ fontSize: 11, color: '#6d6251', fontWeight: 600 }}>{linha.semana}</span>
                    </td>
                    <td style={{ padding: '14px', color: '#2563eb', fontWeight: 700 }}>{linha.bioStart}</td>
                    <td style={{ padding: '14px', color: '#16a34a', fontWeight: 700 }}>{linha.bioGreen}</td>
                    <td style={{ padding: '14px', color: '#ca8a04', fontWeight: 700 }}>{linha.bioBloom}</td>
                    <td style={{ padding: '14px', fontWeight: 900, color: '#0d2410' }}>{linha.usCmAlvo}</td>
                    <td style={{ padding: '14px', fontWeight: 700, color: '#16a34a' }}>{linha.phAlvo}</td>
                    <td style={{ padding: '14px', color: '#4b5563', fontSize: 12, lineHeight: 1.4 }}>{linha.observacao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}