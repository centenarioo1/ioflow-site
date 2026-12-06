// app/calculadora/CalculadoraClient.tsx
'use client';

import React, { useState } from 'react';
import { 
  Calculator, 
  Droplets, 
  Sparkles, 
  Sprout, 
  Layers, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  FlaskConical,
  BookOpen
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import TrustBar from '@/components/TrustBar';
import WhatsAppButton from '@/components/WhatsAppButton';

type TipoSubstrato = 'coco-mix' | 'biomix' | 'super-solo';

interface TabelaSemanal {
  semana: number;
  fase: string;
  faseTipo: 'mudas' | 'veg' | 'flora' | 'agua_pura';
  bioStartDose: number; // ml por L
  bioGreenDose: number; // ml por L (base inerte)
  bioPotassiumDose: number; // ml por L
  condutividadeCoco: string;
  condutividadeBioMix: string;
  condutividadeSuperSolo: string;
  observacao: string;
}

const CRONOGRAMA_CULTIVO: TabelaSemanal[] = [
  {
    semana: 1,
    fase: 'Germinação / Estacas',
    faseTipo: 'mudas',
    bioStartDose: 10,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: '400 – 600 µS/cm',
    condutividadeBioMix: '300 – 500 µS/cm',
    condutividadeSuperSolo: '300 – 500 µS/cm',
    observacao: 'Bio-Start® para indução radicular inicial sem estresse salino.'
  },
  {
    semana: 2,
    fase: 'Enraizamento Inicial',
    faseTipo: 'mudas',
    bioStartDose: 20,
    bioGreenDose: 10,
    bioPotassiumDose: 0,
    condutividadeCoco: '600 – 800 µS/cm',
    condutividadeBioMix: '500 – 700 µS/cm',
    condutividadeSuperSolo: '300 – 500 µS/cm',
    observacao: 'Desenvolvimento da cabeleira radicular e arranque vegetativo.'
  },
  {
    semana: 3,
    fase: 'Vegetativo Inicial',
    faseTipo: 'veg',
    bioStartDose: 40,
    bioGreenDose: 20,
    bioPotassiumDose: 0,
    condutividadeCoco: '1000 – 1200 µS/cm',
    condutividadeBioMix: '800 – 1000 µS/cm',
    condutividadeSuperSolo: '400 – 600 µS/cm',
    observacao: 'Dose de topo do Bio-Start® para estruturação radicular e expansão foliar.'
  },
  {
    semana: 4,
    fase: 'Vegetativo Pleno',
    faseTipo: 'veg',
    bioStartDose: 40,
    bioGreenDose: 40,
    bioPotassiumDose: 0,
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
    observacao: 'Pico vegetativo com máxima síntese de biomassa foliar.'
  },
  {
    semana: 5,
    fase: 'Expansão Estrutural',
    faseTipo: 'veg',
    bioStartDose: 20,
    bioGreenDose: 40,
    bioPotassiumDose: 0,
    condutividadeCoco: '1400 – 1600 µS/cm',
    condutividadeBioMix: '1200 – 1400 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
    observacao: 'Fortalecimento de galhos e internós resistentes.'
  },
  {
    semana: 6,
    fase: 'Pré-Transição Floral',
    faseTipo: 'veg',
    bioStartDose: 20,
    bioGreenDose: 40,
    bioPotassiumDose: 0,
    condutividadeCoco: '1400 – 1600 µS/cm',
    condutividadeBioMix: '1200 – 1400 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
    observacao: 'Preparação para virada do fotoperíodo e indução de botões.'
  },
  {
    semana: 7,
    fase: 'Transição / Indução',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 20,
    bioPotassiumDose: 0,
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
    observacao: 'Desaceleração do nitrogênio e alongamento de nós.'
  },
  {
    semana: 8,
    fase: 'Início da Floração',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 10,
    bioPotassiumDose: 0,
    condutividadeCoco: '1000 – 1200 µS/cm',
    condutividadeBioMix: '800 – 1000 µS/cm',
    condutividadeSuperSolo: '600 – 800 µS/cm',
    observacao: 'Primeiros botões florais aparentes.'
  },
  {
    semana: 9,
    fase: 'Floração Inicial',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 10,
    bioPotassiumDose: 20,
    condutividadeCoco: '1400 – 1600 µS/cm',
    condutividadeBioMix: '1200 – 1400 µS/cm',
    condutividadeSuperSolo: '800 – 1000 µS/cm',
    observacao: 'Introdução do Bio-Potassium® para virada do metabolismo PK.'
  },
  {
    semana: 10,
    fase: 'Formação de Botões',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 5,
    bioPotassiumDose: 40,
    condutividadeCoco: '1600 – 1800 µS/cm',
    condutividadeBioMix: '1400 – 1600 µS/cm',
    condutividadeSuperSolo: '1000 – 1200 µS/cm',
    observacao: 'Formação intensa de botões florais e preparação para abertura.'
  },
  {
    semana: 11,
    fase: 'Floração Plena',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 0,
    bioPotassiumDose: 60,
    condutividadeCoco: '1800 – 2000 µS/cm',
    condutividadeBioMix: '1600 – 1800 µS/cm',
    condutividadeSuperSolo: '1200 – 1400 µS/cm',
    observacao: 'Carga pesada de Potássio e Fósforo para expansão dos botões.'
  },
  {
    semana: 12,
    fase: 'Floração Intensa',
    faseTipo: 'flora',
    bioStartDose: 10,
    bioGreenDose: 0,
    bioPotassiumDose: 60,
    condutividadeCoco: '1800 – 2000 µS/cm',
    condutividadeBioMix: '1600 – 1800 µS/cm',
    condutividadeSuperSolo: '1200 – 1400 µS/cm',
    observacao: 'Sustentação da floração e preenchimento dos frutos e flores.'
  },
  {
    semana: 13,
    fase: 'Floração Máxima',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 80,
    condutividadeCoco: '2000 – 2200 µS/cm',
    condutividadeBioMix: '1800 – 2000 µS/cm',
    condutividadeSuperSolo: '1400 – 1600 µS/cm',
    observacao: 'Dose completa de 80 mL/L de Bio-Potassium® para flores firmes, perfumadas e frutos doces.'
  },
  {
    semana: 14,
    fase: 'Maturação / Água Pura',
    faseTipo: 'agua_pura',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: '200 – 400 µS/cm',
    condutividadeBioMix: '200 – 400 µS/cm',
    condutividadeSuperSolo: '200 – 400 µS/cm',
    observacao: 'Início da lavagem de raízes apenas com água pura desclorada.'
  },
  {
    semana: 15,
    fase: 'Finalização com Água Pura',
    faseTipo: 'agua_pura',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: '< 300 µS/cm',
    condutividadeBioMix: '< 300 µS/cm',
    condutividadeSuperSolo: '< 300 µS/cm',
    observacao: 'Consumo acelerado das reservas nutricionais foliares.'
  },
  {
    semana: 16,
    fase: 'Colheita',
    faseTipo: 'agua_pura',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: 'Água Pura',
    condutividadeBioMix: 'Água Pura',
    condutividadeSuperSolo: 'Água Pura',
    observacao: 'Planta perfeitamente limpa, matura e pronta para a colheita.'
  }
];

export default function CalculadoraClient() {
  const [litrosAgua, setLitrosAgua] = useState<number>(5);
  const [tipoSubstrato, setTipoSubstrato] = useState<TipoSubstrato>('coco-mix');
  const [semanaAtiva, setSemanaAtiva] = useState<number>(3);

  const semanaInfo = CRONOGRAMA_CULTIVO.find(s => s.semana === semanaAtiva) || CRONOGRAMA_CULTIVO[2];

  // Ajustes de dosagem conforme o substrato
  let baseBioGreen = semanaInfo.bioGreenDose;
  let bioGreenDose = baseBioGreen;
  let condutividadeAlvo = semanaInfo.condutividadeCoco;
  let phAlvo = '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)';
  let frequenciaRega = 'Diária ou a cada 2 dias (100% Fertirrigado)';

  if (tipoSubstrato === 'biomix') {
    bioGreenDose = Math.max(0, baseBioGreen - 5);
    condutividadeAlvo = semanaInfo.condutividadeBioMix;
    phAlvo = '6.0 – 6.5';
    frequenciaRega = '1x a cada 2 regas (Intercalando com água pura)';
  } else if (tipoSubstrato === 'super-solo') {
    bioGreenDose = Math.max(0, baseBioGreen - 10);
    condutividadeAlvo = semanaInfo.condutividadeSuperSolo;
    phAlvo = '6.2 – 6.8 (Água desclorada regulada)';
    frequenciaRega = 'Regas suaves mantendo a umidade constante';
  }

  // Cálculos volumétricos
  const totalBioStart = Math.round(semanaInfo.bioStartDose * litrosAgua);
  const totalBioGreen = Math.round(bioGreenDose * litrosAgua);
  const totalBioPotassium = Math.round(semanaInfo.bioPotassiumDose * litrosAgua);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#07150a', color: '#ffffff', minHeight: '100vh', paddingBottom: 80 }}>
      <SiteHeader />

      {/* HERO HERO */}
      <div style={{ background: 'linear-gradient(180deg, #0d2410 0%, #07150a 100%)', padding: '100px 24px 40px', borderBottom: '1px solid rgba(212, 168, 67, 0.2)', textAlign: 'center', marginTop: 64 }}>
        <div style={{ maxWidth: 850, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212, 168, 67, 0.15)', border: '1px solid rgba(212, 168, 67, 0.3)', padding: '6px 14px', borderRadius: 999, color: '#d4a843', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', marginBottom: 14 }}>
            <Calculator size={14} /> CALCULADORA NUTRICIONAL BIOFLOW®
          </div>
          <h1 style={{ fontSize: 'clamp(26px, 4.5vw, 42px)', fontWeight: 900, color: '#ffffff', margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            Calculadora de Dosagem & <span style={{ color: '#22c55e' }}>Condutividade (µS/cm)</span>
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', maxWidth: 680, margin: '0 auto', lineHeight: 1.6 }}>
            Selecione o volume do reservatório de água, o tipo de substrato e a semana do ciclo (1 a 16) para obter as doses exatas de Bio-Start®, Bio-Green® e Bio-Potassium®.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px' }}>

        {/* PAINEL DE CONTROLE DE INPUTS */}
        <div style={{ background: 'rgba(15, 28, 15, 0.85)', border: '1px solid rgba(212, 168, 67, 0.3)', borderRadius: 18, padding: 28, marginBottom: 36 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 28 }}>
            
            {/* INPUT 1: VOLUME DE ÁGUA */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 800, color: '#d4a843', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Droplets size={16} /> 1. Volume de Água na Rega (Litros):
              </label>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input 
                  type="number"
                  min={1}
                  max={1000}
                  value={litrosAgua}
                  onChange={(e) => setLitrosAgua(Math.max(1, Number(e.target.value) || 1))}
                  style={{ 
                    background: 'rgba(0,0,0,0.5)', 
                    border: '1.5px solid #d4a843', 
                    borderRadius: 12, 
                    color: '#ffffff', 
                    fontSize: 20, 
                    fontWeight: 900, 
                    padding: '12px 16px', 
                    width: '120px', 
                    textAlign: 'center',
                    outline: 'none' 
                  }}
                />
                <span style={{ fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.8)' }}>Litros de Água Desclorada</span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                {[1, 2, 5, 10, 20, 50].map((v) => (
                  <button
                    key={v}
                    onClick={() => setLitrosAgua(v)}
                    style={{
                      background: litrosAgua === v ? '#d4a843' : 'rgba(255,255,255,0.06)',
                      color: litrosAgua === v ? '#07150a' : 'rgba(255,255,255,0.8)',
                      border: 'none',
                      borderRadius: 8,
                      padding: '5px 12px',
                      fontSize: 12,
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    {v}L
                  </button>
                ))}
              </div>
            </div>

            {/* INPUT 2: SUBSTRATO */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 800, color: '#d4a843', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Layers size={16} /> 2. Escolha o Substrato de Cultivo:
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { id: 'coco-mix', label: 'BIOFLOW Coco Mix (100% Inerte)' },
                  { id: 'biomix', label: 'Substrato BioMix Rico em Húmus (-5mL Bio-Green)' },
                  { id: 'super-solo', label: 'Super Solo Completo (-10mL Bio-Green)' },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setTipoSubstrato(s.id as TipoSubstrato)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      textAlign: 'left',
                      fontSize: 13,
                      fontWeight: 800,
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      background: tipoSubstrato === s.id ? 'rgba(34, 197, 94, 0.18)' : 'rgba(255,255,255,0.03)',
                      color: tipoSubstrato === s.id ? '#4ade80' : 'rgba(255,255,255,0.75)',
                      border: tipoSubstrato === s.id ? '1.5px solid #22c55e' : '1px solid rgba(255,255,255,0.08)'
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* INPUT 3: SELETOR DE SEMANAS (1 a 16) */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 800, color: '#d4a843', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <Clock size={16} /> 3. Selecione a Semana do Ciclo (1 a 16):
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(60px, 1fr))', gap: 6 }}>
              {CRONOGRAMA_CULTIVO.map((s) => {
                const isSelected = s.semana === semanaAtiva;
                const isMuda = s.faseTipo === 'mudas';
                const isVeg = s.faseTipo === 'veg';
                const isFlora = s.faseTipo === 'flora';
                const colorHex = isMuda ? '#60a5fa' : (isVeg ? '#4ade80' : (isFlora ? '#facc15' : '#c084fc'));
                return (
                  <button
                    key={s.semana}
                    onClick={() => setSemanaAtiva(s.semana)}
                    style={{
                      padding: '8px 4px',
                      borderRadius: 10,
                      border: isSelected ? '2px solid #facc15' : '1px solid rgba(255,255,255,0.1)',
                      background: isSelected ? 'rgba(250, 204, 21, 0.2)' : 'rgba(0,0,0,0.3)',
                      color: isSelected ? '#facc15' : colorHex,
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s'
                    }}
                  >
                    <div style={{ fontSize: 9, textTransform: 'uppercase', opacity: 0.8 }}>Sem</div>
                    <div style={{ fontSize: 15, fontWeight: 900 }}>{s.semana}</div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* RESULTADO DA DOSAGEM PARA A SEMANA */}
        <div style={{ background: 'linear-gradient(145deg, #0d2410 0%, #153818 100%)', border: '2px solid #22c55e', borderRadius: 20, padding: 32, marginBottom: 40, boxShadow: '0 12px 30px rgba(0,0,0,0.35)' }}>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 16 }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 900, textTransform: 'uppercase', color: '#4ade80', letterSpacing: '0.05em' }}>
                SEMANA {semanaInfo.semana} — {semanaInfo.fase}
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: '#ffffff', margin: '4px 0 0' }}>
                Dosagem Recomendada para {litrosAgua}L de Água
              </h2>
            </div>

            <div style={{ background: 'rgba(212, 168, 67, 0.15)', border: '1px solid #d4a843', padding: '8px 16px', borderRadius: 12, color: '#facc15', fontSize: 13, fontWeight: 800 }}>
              Condutividade Alvo: {condutividadeAlvo}
            </div>
          </div>

          {/* DADOS DOS TRÊS FERTILIZANTES */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
            
            {/* BIO-START */}
            <div style={{ background: 'rgba(96, 165, 250, 0.08)', border: '1px solid rgba(96, 165, 250, 0.3)', borderRadius: 14, padding: 18 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#60a5fa', textTransform: 'uppercase' }}>
                Bio-Start® (Enraizamento)
              </span>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', margin: '6px 0' }}>
                {totalBioStart} <span style={{ fontSize: 16, color: '#93c5fd' }}>mL</span>
              </div>
              <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)' }}>
                ({semanaInfo.bioStartDose} mL / Litro de água)
              </span>
            </div>

            {/* BIO-GREEN */}
            <div style={{ background: 'rgba(74, 222, 128, 0.08)', border: '1px solid rgba(74, 222, 128, 0.3)', borderRadius: 14, padding: 18 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#4ade80', textTransform: 'uppercase' }}>
                Bio-Green® (Vegetação)
              </span>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', margin: '6px 0' }}>
                {totalBioGreen} <span style={{ fontSize: 16, color: '#86efac' }}>mL</span>
              </div>
              <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)' }}>
                ({bioGreenDose} mL / Litro de água)
              </span>
            </div>

            {/* BIO-POTASSIUM */}
            <div style={{ background: 'rgba(250, 204, 21, 0.08)', border: '1px solid rgba(250, 204, 21, 0.3)', borderRadius: 14, padding: 18 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#facc15', textTransform: 'uppercase' }}>
                Bio-Potassium® (Floração)
              </span>
              <div style={{ fontSize: 32, fontWeight: 900, color: '#ffffff', margin: '6px 0' }}>
                {totalBioPotassium} <span style={{ fontSize: 16, color: '#fde047' }}>mL</span>
              </div>
              <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.7)' }}>
                ({semanaInfo.bioPotassiumDose} mL / Litro de água)
              </span>
            </div>

          </div>

          {/* DADOS TÉCNICOS ADICIONAIS */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, background: 'rgba(0,0,0,0.3)', padding: 16, borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
            <div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', display: 'block' }}>Faixa de pH Recomendado</span>
              <strong style={{ fontSize: 14, color: '#4ade80' }}>{phAlvo}</strong>
            </div>
            <div>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', display: 'block' }}>Frequência de Rega</span>
              <strong style={{ fontSize: 13, color: '#d4a843' }}>{frequenciaRega}</strong>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', display: 'block' }}>Observação do Manejo</span>
              <span style={{ fontSize: 12.5, color: '#ffffff', fontWeight: 600 }}>{semanaInfo.observacao}</span>
            </div>
          </div>

        </div>

      </div>

      <TrustBar />
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
