// app/guia-cultivo/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Droplet, Sun, Wind, Activity, Download, ShieldCheck, HelpCircle, Sprout, Layers, Sparkles } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

type TipoSolo = 'inerte' | 'rico' | 'super';

interface LinhaTabela {
  fase: string;
  semana: string;
  bioStart: string;
  bioGreen: string;
  bioPotassium: string;
  bioEM1: string;
  bioMelaco: string;
  ecMicrosiemens: string;
  phTarget: string;
  observacao: string;
}

const DADOS_SOLOS: Record<TipoSolo, {
  nome: string;
  subtitulo: string;
  descricao: string;
  manejoFertirrigacao: string;
  corBadge: { bg: string; text: string; border: string };
  tabela: LinhaTabela[];
}> = {
  inerte: {
    nome: '1. Fibra de Coco e Perlita (50% / 50% — Inerte)',
    subtitulo: 'BIOFLOW Coco Mix (50% Fibra de Coco + 50% Perlita Expandida Grossa)',
    descricao: 'Substrato 100% inerte com condutividade residual nula (< 200 µS/cm). Requer fertirrigação organomineral contínua e equilibrada em todas as regas.',
    manejoFertirrigacao: 'Fertirrigação contínua em todas as regas. A planta depende 100% dos nutrientes líquidos.',
    corBadge: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    tabela: [
      { fase: 'Mudas / Clones', semana: 'Semana 1', bioStart: '15 - 20 ml/L', bioGreen: '-', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '600 - 800 µS/cm', phTarget: '5.8 - 6.0', observacao: 'Enraizamento e inoculação biológica inicial' },
      { fase: 'Vegetativo Inicial', semana: 'Semana 2', bioStart: '20 ml/L', bioGreen: '20 ml/L', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '1000 - 1200 µS/cm', phTarget: '5.8 - 6.1', observacao: 'Desenvolvimento do sistema radicular e estrutura' },
      { fase: 'Vegetativo Pleno', semana: 'Semanas 3-4', bioStart: '20 ml/L', bioGreen: '40 ml/L', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 - 10 ml/L', ecMicrosiemens: '1200 - 1400 µS/cm', phTarget: '6.0 - 6.2', observacao: 'Ramificação e acúmulo de biomassa verde' },
      { fase: 'Transição Floração', semana: 'Semana 5', bioStart: '10 ml/L', bioGreen: '30 ml/L', bioPotassium: '20 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1400 - 1600 µS/cm', phTarget: '6.0 - 6.3', observacao: 'Indução floral e alongamento dos entre-nós' },
      { fase: 'Floração Plena', semana: 'Semanas 6-8', bioStart: '-', bioGreen: '20 ml/L', bioPotassium: '40 - 50 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1800 - 2200 µS/cm', phTarget: '6.2 - 6.5', observacao: 'Engorda de frutos/flores e produção de resina' },
      { fase: 'Maturação / Flush', semana: 'Semanas 9-10', bioStart: '-', bioGreen: '-', bioPotassium: '-', bioEM1: '-', bioMelaco: '-', ecMicrosiemens: '100 - 300 µS/cm', phTarget: '6.0 - 6.5', observacao: 'Apenas água filtrada para limpeza de sais' },
    ]
  },
  rico: {
    nome: '2. Substrato Rico (BioMix 40/30/10 + 20% Bio-Humus)',
    subtitulo: 'BIOFLOW Substrato Rico (Turfa + Perlita + Casca de Arroz Carbonizada + 20% Húmus de Minhoca)',
    descricao: 'Substrato semi-inerte organomineral enriquecido com 20% de vermicomposto puro. Fornece microbiologia e nutrição leve inicial.',
    manejoFertirrigacao: 'Regas intercaladas: 1 rega com adubação líquida e 1 rega apenas com água desclorada.',
    corBadge: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    tabela: [
      { fase: 'Mudas / Clones', semana: 'Semana 1', bioStart: '10 ml/L', bioGreen: '-', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '400 - 600 µS/cm', phTarget: '6.0 - 6.2', observacao: 'Nutrição nativa do Húmus + estímulo de raízes' },
      { fase: 'Vegetativo Inicial', semana: 'Semana 2', bioStart: '15 ml/L', bioGreen: '15 ml/L', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '800 - 1000 µS/cm', phTarget: '6.0 - 6.3', observacao: 'Suporte à microbiota do solo e folhas verdes' },
      { fase: 'Vegetativo Pleno', semana: 'Semanas 3-4', bioStart: '15 ml/L', bioGreen: '30 ml/L', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 - 10 ml/L', ecMicrosiemens: '1000 - 1200 µS/cm', phTarget: '6.2 - 6.4', observacao: 'Aceleração vegetal com absorção contínua' },
      { fase: 'Transição Floração', semana: 'Semana 5', bioStart: '10 ml/L', bioGreen: '20 ml/L', bioPotassium: '20 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1300 - 1500 µS/cm', phTarget: '6.2 - 6.5', observacao: 'Suplementação de Fósforo e Potássio organomineral' },
      { fase: 'Floração Plena', semana: 'Semanas 6-8', bioStart: '-', bioGreen: '15 ml/L', bioPotassium: '40 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1600 - 2000 µS/cm', phTarget: '6.3 - 6.8', observacao: 'Pico de floração e densidade aromática' },
      { fase: 'Maturação / Flush', semana: 'Semanas 9-10', bioStart: '-', bioGreen: '-', bioPotassium: '-', bioEM1: '-', bioMelaco: '-', ecMicrosiemens: '200 - 400 µS/cm', phTarget: '6.2 - 6.8', observacao: 'Flush com água desclorada' },
    ]
  },
  super: {
    nome: '3. Super Solo (Super Solo Completo / Living Soil)',
    subtitulo: 'BIOFLOW Super Solo Vivo (BioMix + Bio-Humus + Bio-Aves + Bio-Mamona + Bokashi + Minerais)',
    descricao: 'Solo vivo autossuficiente carregado de matéria orgânica nobre. Na vegetação requer MENOS fertilizante líquido (apenas ativação biológica). Na floração exige a fertirrigação IGUAL ao Substrato Rico.',
    manejoFertirrigacao: 'Vegetação: Menos fertilizante líquido (Apenas Bio-EM1 + Bio-Melaço). Floração: Fertirrigação cheia com Bio-Potassium.',
    corBadge: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    tabela: [
      { fase: 'Mudas / Clones', semana: 'Semana 1', bioStart: '5 - 10 ml/L', bioGreen: '-', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '300 - 500 µS/cm', phTarget: '6.2 - 6.5', observacao: 'Apenas ativação biológica (solo já possui carga nativa)' },
      { fase: 'Vegetativo Inicial', semana: 'Semana 2', bioStart: '10 ml/L', bioGreen: '-', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '5 ml/L', ecMicrosiemens: '400 - 600 µS/cm', phTarget: '6.2 - 6.5', observacao: 'O Nitrogênio do Esterco e Mamona alimenta a vegetação' },
      { fase: 'Vegetativo Pleno', semana: 'Semanas 3-4', bioStart: '10 ml/L', bioGreen: '10 ml/L', bioPotassium: '-', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '500 - 800 µS/cm', phTarget: '6.3 - 6.6', observacao: 'Bio-EM1 + Bio-Melaço solubilizam os minerais nativos' },
      { fase: 'Transição Floração', semana: 'Semana 5', bioStart: '-', bioGreen: '20 ml/L', bioPotassium: '20 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1300 - 1500 µS/cm', phTarget: '6.3 - 6.7', observacao: 'Início do reforço líquido para a alta demanda de P & K' },
      { fase: 'Floração Plena', semana: 'Semanas 6-8', bioStart: '-', bioGreen: '15 ml/L', bioPotassium: '40 ml/L', bioEM1: '10 ml/L', bioMelaco: '10 ml/L', ecMicrosiemens: '1600 - 2000 µS/cm', phTarget: '6.4 - 6.8', observacao: 'Fertirrigação ativa IGUAL ao Substrato Rico para peso de fruto' },
      { fase: 'Maturação / Flush', semana: 'Semanas 9-10', bioStart: '-', bioGreen: '-', bioPotassium: '-', bioEM1: '-', bioMelaco: '-', ecMicrosiemens: '200 - 400 µS/cm', phTarget: '6.3 - 6.8', observacao: 'Apenas água filtrada' },
    ]
  }
};

export default function GuiaCultivoPage() {
  const [tipoSoloAtivo, setTipoSoloAtivo] = useState<TipoSolo>('inerte');
  const dados = DADOS_SOLOS[tipoSoloAtivo];

  return (
    <div style={{ background: '#f8f6f0', minHeight: '100vh', paddingTop: 102, fontFamily: "'Inter', sans-serif" }}>
      <SiteHeader />

      <section style={{ background: '#0a1a0d', color: 'white', padding: '50px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: 840, margin: '0 auto' }}>
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.15em', color: '#d4a843', textTransform: 'uppercase' }}>
            MANUAL TÉCNICO & PROTOCOLO AGRONÔMICO BIOFLOW®
          </span>
          <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 42px)', fontWeight: 900, margin: '10px 0 14px', lineHeight: 1.15 }}>
            Guia de Fertirrigação & Tabela Nutricional
          </h1>
          <p style={{ fontSize: 15, color: '#9ca3af', lineHeight: 1.6, maxWidth: 720, margin: '0 auto' }}>
            Consulte a dosagem recomendada por litro de água para cada tipo de solo, ajustando os parâmetros de Condutividade Elétrica em Microsiemens (µS/cm) e pH.
          </p>
        </div>
      </section>

      <main style={{ maxWidth: 1150, margin: '0 auto', padding: '40px 20px 80px' }}>
        
        {/* PARÂMETROS TÉCNICOS BÁSICOS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 36 }}>
          <div style={{ background: 'white', padding: 20, borderRadius: 16, border: '1px solid #e7e2d6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#15803d', fontWeight: 800, marginBottom: 6 }}>
              <Activity size={20} /> Faixa de pH Ideal
            </div>
            <p style={{ fontSize: 20, fontWeight: 900, color: '#111827', margin: 0 }}>5.8 a 6.8</p>
            <p style={{ fontSize: 12, color: '#6b7280', margin: '4px 0 0' }}>5.8-6.2 (Inerte) | 6.2-6.8 (Solo Vivo)</p>
          </div>

          <div style={{ background: 'white', padding: 20, borderRadius: 16, border: '1px solid #e7e2d6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#0284c7', fontWeight: 800, marginBottom: 6 }}>
              <Droplet size={20} /> Unidade de Medida
            </div>
            <p style={{ fontSize: 20, fontWeight: 900, color: '#111827', margin: 0 }}>µS/cm (Microsiemens)</p>
            <p style={{ fontSize: 12, color: '#6b7280', margin: '4px 0 0' }}>1.000 µS/cm = 1.0 mS/cm (ou ~ 500 PPM)</p>
          </div>

          <div style={{ background: 'white', padding: 20, borderRadius: 16, border: '1px solid #e7e2d6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#d4a843', fontWeight: 800, marginBottom: 6 }}>
              <Sun size={20} /> Temperatura da Água
            </div>
            <p style={{ fontSize: 20, fontWeight: 900, color: '#111827', margin: 0 }}>20°C a 23°C</p>
            <p style={{ fontSize: 12, color: '#6b7280', margin: '4px 0 0' }}>Máxima oxigenação e vida microbiana</p>
          </div>
        </div>

        {/* SELETOR DE SOLOS */}
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: '#0d2410', marginBottom: 12, textAlign: 'center' }}>
            Selecione o seu Substrato BIOFLOW® para ver a Tabela Exata:
          </h2>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {(['inerte', 'rico', 'super'] as TipoSolo[]).map((tipoSolo) => {
              const infoSolo = DADOS_SOLOS[tipoSolo];
              const ativo = tipoSoloAtivo === tipoSolo;
              return (
                <button
                  key={tipoSolo}
                  onClick={() => setTipoSoloAtivo(tipoSolo)}
                  style={{
                    padding: '12px 22px',
                    borderRadius: 12,
                    border: ativo ? '2px solid #15803d' : '1px solid #d1d5db',
                    background: ativo ? '#0d2410' : '#ffffff',
                    color: ativo ? '#ffffff' : '#374151',
                    fontWeight: 800,
                    fontSize: 13.5,
                    cursor: 'pointer',
                    boxShadow: ativo ? '0 4px 14px rgba(13,36,16,0.25)' : '0 1px 3px rgba(0,0,0,0.05)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {infoSolo.nome}
                </button>
              );
            })}
          </div>
        </div>

        {/* DETALHES DO SOLO SELECIONADO */}
        <div style={{ background: 'white', borderRadius: 20, border: '1px solid #e7e2d6', padding: 24, marginBottom: 28, boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, fontWeight: 800, padding: '4px 12px', borderRadius: 999, background: dados.corBadge.bg, color: dados.corBadge.text, border: `1px solid ${dados.corBadge.border}` }}>
              SUBSTRATO SELECIONADO
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 900, color: '#0d2410', margin: 0 }}>
              {dados.subtitulo}
            </h3>
          </div>
          <p style={{ fontSize: 13.5, color: '#4b5563', lineHeight: 1.5, margin: '0 0 12px' }}>
            {dados.descricao}
          </p>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '10px 14px', borderRadius: 10, fontSize: 12.5, color: '#166534', fontWeight: 700 }}>
            <strong>💡 Diretriz de Manejo:</strong> {dados.manejoFertirrigacao}
          </div>
        </div>

        {/* TABELA DE ALIMENTAÇÃO */}
        <div style={{ background: 'white', borderRadius: 20, border: '1px solid #e7e2d6', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', marginBottom: 40 }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 900, margin: 0, color: '#0d2410' }}>
                Tabela Semanal de Diluição (ml por Litro de água)
              </h3>
              <p style={{ fontSize: 13, color: '#6b7280', margin: '4px 0 0' }}>
                Dilua os produtos na ordem: Água → Bio-Start / Bio-Green / Bio-Potassium → Bio-EM1 → Bio-Melaço
              </p>
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, background: 'rgba(34,197,94,0.1)', color: '#15803d', padding: '6px 12px', borderRadius: 8 }}>
              Ciclo Completo (10 Semanas)
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 12.5, minWidth: 800 }}>
              <thead>
                <tr style={{ background: '#faf9f5', borderBottom: '1px solid #e7e2d6', color: '#374151', fontWeight: 800 }}>
                  <th style={{ padding: '14px 16px' }}>Fase</th>
                  <th style={{ padding: '14px 16px' }}>Semana</th>
                  <th style={{ padding: '14px 16px', color: '#166534' }}>Bio-Start®</th>
                  <th style={{ padding: '14px 16px', color: '#15803d' }}>Bio-Green®</th>
                  <th style={{ padding: '14px 16px', color: '#b45309' }}>Bio-Potassium®</th>
                  <th style={{ padding: '14px 16px', color: '#6b21a8' }}>Bio-EM1®</th>
                  <th style={{ padding: '14px 16px', color: '#ca8a04' }}>Bio-Melaço®</th>
                  <th style={{ padding: '14px 16px', color: '#0284c7' }}>Condutividade (µS/cm)</th>
                  <th style={{ padding: '14px 16px' }}>pH Alvo</th>
                  <th style={{ padding: '14px 16px' }}>Objetivo do Manejo</th>
                </tr>
              </thead>
              <tbody>
                {dados.tabela.map((linha, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #f3f4f6', background: i % 2 === 0 ? '#ffffff' : '#fafafa' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#111827' }}>{linha.fase}</td>
                    <td style={{ padding: '14px 16px', color: '#6b7280', fontWeight: 700 }}>{linha.semana}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#166534' }}>{linha.bioStart}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#15803d' }}>{linha.bioGreen}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#b45309' }}>{linha.bioPotassium}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#6b21a8' }}>{linha.bioEM1}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: '#ca8a04' }}>{linha.bioMelaco}</td>
                    <td style={{ padding: '14px 16px', color: '#0284c7', fontWeight: 800 }}>{linha.ecMicrosiemens}</td>
                    <td style={{ padding: '14px 16px', color: '#374151', fontWeight: 700 }}>{linha.phTarget}</td>
                    <td style={{ padding: '14px 16px', color: '#6b7280', fontSize: 12 }}>{linha.observacao}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* DICAS TÉCNICAS */}
        <div style={{ background: '#0a1a0d', color: 'white', borderRadius: 20, padding: 32 }}>
          <h3 style={{ fontSize: 20, fontWeight: 900, margin: '0 0 16px', color: '#d4a843' }}>
            Regras de Ouro BIOFLOW® para Altas Produtividades
          </h3>
          <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, padding: 0, listStyle: 'none', margin: 0, fontSize: 13.5, color: '#e5e7eb', lineHeight: 1.6 }}>
            <li><strong>1. Qualidade da Água:</strong> Utilize água sem cloro. Caso utilize água de torneira, deixe descansar em recipiente aberto por 24h a 48h antes da mistura.</li>
            <li><strong>2. Ativação dos Microrganismos:</strong> O Bio-EM1® e o Bio-Melaço® atuam em sinergia. O melaço fornece os açúcares que alimentam as bactérias láticas e leveduras.</li>
            <li><strong>3. Ajuste de pH:</strong> Faça a medição e o ajuste do pH sempre APÓS adicionar todos os fertilizantes e bioestimulantes na água.</li>
            <li><strong>4. Leitura do Condutivímetro:</strong> Se a condutividade da sua água base for superior a 200 µS/cm, ajuste a dosagem dos fertilizantes para não ultrapassar o limite da semana.</li>
          </ul>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
