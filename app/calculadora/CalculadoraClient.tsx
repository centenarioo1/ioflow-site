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
  faseTipo: 'mudas' | 'veg' | 'flora' | 'flush';
  bioStartDose: number; // ml por L
  bioGreenDose: number; // ml por L
  bioPotassiumDose: number; // ml por L
  condutividadeCoco: string;
  condutividadeBioMix: string;
  condutividadeSuperSolo: string;
  observacao: string;
}

const CRONOGRAMA_CULTIVO: TabelaSemanal[] = [
  {
    semana: 1,
    fase: 'Germinação / Mudas / Estaca',
    faseTipo: 'mudas',
    bioStartDose: 20,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: '600 – 800 µS/cm',
    condutividadeBioMix: '500 – 700 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
    observacao: 'Bio-Start® para estimular calejamento e expansão de radícelas sem estresse osmótico.'
  },
  {
    semana: 2,
    fase: 'Enraizamento Pleno & Início Veg',
    faseTipo: 'mudas',
    bioStartDose: 20,
    bioGreenDose: 10,
    bioPotassiumDose: 0,
    condutividadeCoco: '800 – 1000 µS/cm',
    condutividadeBioMix: '700 – 900 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
    observacao: 'Início da introdução suave do Bio-Green® (0 a 10ml no Super Solo).'
  },
  {
    semana: 3,
    fase: 'Vegetativo Pleno (Expansão Foliar)',
    faseTipo: 'veg',
    bioStartDose: 0,
    bioGreenDose: 40,
    bioPotassiumDose: 0,
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
    observacao: 'Desenvolvimento foliar intenso. No Super Solo usar apenas 0-10ml se necessário.'
  },
  {
    semana: 4,
    fase: 'Vegetativo Final & Pré-Flora',
    faseTipo: 'veg',
    bioStartDose: 10,
    bioGreenDose: 40,
    bioPotassiumDose: 0,
    condutividadeCoco: '1200 – 1400 µS/cm',
    condutividadeBioMix: '1000 – 1200 µS/cm',
    condutividadeSuperSolo: '300 – 600 µS/cm',
    observacao: 'Reforço de Bio-Start® de 10ml para preparar a zona radicular para o salto floral.'
  },
  {
    semana: 5,
    fase: 'Início de Floração / Transição',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 10,
    bioPotassiumDose: 40,
    condutividadeCoco: '1800 µS/cm',
    condutividadeBioMix: '1600 µS/cm',
    condutividadeSuperSolo: '800 – 1200 µS/cm',
    observacao: 'Virada da solução para Bio-Potassium®. Aparecimento dos primeiros pistilos.'
  },
  {
    semana: 6,
    fase: 'Floração Plena (Formação de Botões)',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 45,
    condutividadeCoco: '1800 – 2000 µS/cm',
    condutividadeBioMix: '1600 – 1800 µS/cm',
    condutividadeSuperSolo: '1000 – 1400 µS/cm',
    observacao: 'Alta demanda metabólica por Fósforo e Potássio solúveis.'
  },
  {
    semana: 7,
    fase: 'Pico de Engorda Floral & Resina',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 50,
    condutividadeCoco: '2000 – 2200 µS/cm',
    condutividadeBioMix: '1800 – 2000 µS/cm',
    condutividadeSuperSolo: '1200 – 1600 µS/cm',
    observacao: 'Dose máxima de Bio-Potassium® para densidade, terpenos e acúmulo de brix.'
  },
  {
    semana: 8,
    fase: 'Manutenção de Carga Floral',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 50,
    condutividadeCoco: '2000 – 2200 µS/cm',
    condutividadeBioMix: '1800 – 2000 µS/cm',
    condutividadeSuperSolo: '1200 – 1600 µS/cm',
    observacao: 'Sustentação de engorda pesada sem salinizar a rizosfera.'
  },
  {
    semana: 9,
    fase: 'Maturação de Flores & Terpenos',
    faseTipo: 'flora',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 30,
    condutividadeCoco: '1400 – 1600 µS/cm',
    condutividadeBioMix: '1200 – 1400 µS/cm',
    condutividadeSuperSolo: '800 – 1000 µS/cm',
    observacao: 'Redução gradual de dosagem preparando a planta para a colheita.'
  },
  {
    semana: 10,
    fase: 'Flush / Lavagem Final',
    faseTipo: 'flush',
    bioStartDose: 0,
    bioGreenDose: 0,
    bioPotassiumDose: 0,
    condutividadeCoco: '200 – 400 µS/cm',
    condutividadeBioMix: '200 – 400 µS/cm',
    condutividadeSuperSolo: '200 – 400 µS/cm',
    observacao: 'Uso exclusivo de água pura desclorada para consumo das reservas nutricionais.'
  }
];

export default function CalculadoraClient() {
  const [litrosAgua, setLitrosAgua] = useState<number>(5);
  const [tipoSubstrato, setTipoSubstrato] = useState<TipoSubstrato>('biomix');
  const [semanaAtiva, setSemanaAtiva] = useState<number>(3);

  const semanaInfo = CRONOGRAMA_CULTIVO.find(s => s.semana === semanaAtiva) || CRONOGRAMA_CULTIVO[2];

  // Cálculo das doses totais em mL com base no volume de água
  let factorVeg = 1;
  if (tipoSubstrato === 'super-solo') {
    factorVeg = 0.15; // Dosagem drasticamente reduzida no Super Solo Vivo
  } else if (tipoSubstrato === 'biomix') {
    factorVeg = 0.85;
  }

  const totalBioStart = Math.round(semanaInfo.bioStartDose * litrosAgua);
  const totalBioGreen = Math.round(semanaInfo.bioGreenDose * factorVeg * litrosAgua);
  const totalBioPotassium = Math.round(semanaInfo.bioPotassiumDose * litrosAgua);

  let condutividadeAlvo = semanaInfo.condutividadeBioMix;
  if (tipoSubstrato === 'coco-mix') condutividadeAlvo = semanaInfo.condutividadeCoco;
  if (tipoSubstrato === 'super-solo') condutividadeAlvo = semanaInfo.condutividadeSuperSolo;

  let phAlvo = '6.0 – 6.3';
  if (tipoSubstrato === 'coco-mix') phAlvo = '5.8 – 6.2';
  if (tipoSubstrato === 'super-solo') phAlvo = '6.2 – 6.8';

  let frequenciaRega = '1x a cada 2 regas (Alternar com água pura)';
  if (tipoSubstrato === 'coco-mix') frequenciaRega = 'Fertirrigação em todas as regas (Diária ou a cada 2 dias)';
  if (tipoSubstrato === 'super-solo') frequenciaRega = 'Regas suaves apenas quando o solo pedir';

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: '#f7f3ed', minHeight: '100vh', color: '#1a1a1a' }}>
      <SiteHeader />

      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg, #07150a 0%, #0d2410 100%)', color: 'white', padding: '80px 24px 50px', textAlign: 'center', marginTop: 64 }}>
        <div style={{ maxWidth: 740, margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)', padding: '6px 14px', borderRadius: 999, color: '#d4a843', fontWeight: 800, fontSize: 12, marginBottom: 14 }}>
            <Calculator size={16} /> FERRAMENTA DE FERTIRRIGAÇÃO DE PRECISÃO
          </div>
          <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: 'white', margin: '0 0 10px', letterSpacing: '-0.02em' }}>
            Calculadora Nutricional BIOFLOW®
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.75)', margin: 0 }}>
            Calcule os mL exatos de Bio-Start®, Bio-Green® e Bio-Potassium® para o seu balde ou reservatório em µS/cm.
          </p>
        </div>
      </div>

      {/* PAINEL INTERATIVO */}
      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 20px 80px' }}>
        
        <div style={{ background: '#0d2410', borderRadius: 20, padding: 32, border: '1.5px solid #22c55e', boxShadow: '0 12px 36px rgba(0,0,0,0.15)', color: 'white', marginBottom: 32 }}>
          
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
                    width: 120,
                    textAlign: 'center',
                    outline: 'none'
                  }}
                />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Litros de Água</span>
              </div>
            </div>

            {/* INPUT 2: SUBSTRATO */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 800, color: '#d4a843', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <Layers size={16} /> 2. Escolha o Substrato de Cultivo:
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {[
                  { id: 'coco-mix', label: '100% Inerte (Coco Mix)' },
                  { id: 'biomix', label: 'Semi-Inerte (BioMix)' },
                  { id: 'super-solo', label: 'Super Solo Completo' }
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setTipoSubstrato(s.id as TipoSubstrato)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 10,
                      border: tipoSubstrato === s.id ? '2px solid #22c55e' : '1px solid rgba(255,255,255,0.15)',
                      background: tipoSubstrato === s.id ? '#22c55e' : 'rgba(255,255,255,0.05)',
                      color: tipoSubstrato === s.id ? '#07150a' : '#ffffff',
                      fontWeight: 800,
                      fontSize: 12,
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* INPUT 3: SELETOR DE SEMANAS */}
          <div style={{ marginBottom: 28 }}>
            <label style={{ fontSize: 13, fontWeight: 800, color: '#d4a843', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
              <Clock size={16} /> 3. Selecione a Semana do Ciclo (1 a 10):
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: 8 }}>
              {CRONOGRAMA_CULTIVO.map((s) => (
                <button
                  key={s.semana}
                  onClick={() => setSemanaAtiva(s.semana)}
                  style={{
                    padding: '10px 6px',
                    borderRadius: 10,
                    border: semanaAtiva === s.semana ? '2px solid #d4a843' : '1px solid rgba(255,255,255,0.1)',
                    background: semanaAtiva === s.semana ? '#d4a843' : 'rgba(0,0,0,0.4)',
                    color: semanaAtiva === s.semana ? '#07150a' : '#ffffff',
                    fontWeight: 800,
                    fontSize: 12,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 2,
                    transition: 'all 0.2s'
                  }}
                >
                  <span>Semana {s.semana}</span>
                  <span style={{ fontSize: 9, opacity: 0.8 }}>{s.faseTipo.toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PAINEL DE RESULTADOS */}
          <div style={{ background: 'rgba(0,0,0,0.6)', borderRadius: 16, padding: 24, border: '1px solid rgba(212,168,67,0.3)', marginBottom: 20 }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 12 }}>
              <div>
                <span style={{ fontSize: 11, color: '#d4a843', fontWeight: 800, textTransform: 'uppercase' }}>
                  Fase Atual
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 900, color: '#ffffff', margin: '2px 0 0' }}>
                  Semana {semanaInfo.semana}: {semanaInfo.fase}
                </h3>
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
                  ({tipoSubstrato === 'super-solo' ? '0 a 10' : (tipoSubstrato === 'biomix' ? '30 a 40' : '40')} mL / Litro)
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

      </div>

      <TrustBar />
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}