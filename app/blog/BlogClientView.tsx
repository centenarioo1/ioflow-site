// app/blog/BlogClient.tsx
'use client';

import React, { useState } from 'react';
import { 
  Sprout, 
  Layers, 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  Activity, 
  AlertTriangle,
  Microscope,
  Cpu,
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';

interface ArtigoSubstrato {
  id: string;
  categoria: 'inerte' | 'semi-inerte' | 'super-soil' | 'condicionadores';
  categoriaLabel: string;
  badgeCor: { bg: string; text: string; border: string };
  titulo: string;
  resumo: string;
  tempoLeitura: string;
  conteudo: {
    oQueE: string;
    composicaoExata: string;
    mecanicaSolo: string;
    pontosFortes: string[];
    pontosAtencao: string[];
    protocoloBioflow: {
      bioStart: string;
      bioGreen: string;
      bioPotassium: string;
      bioEM1: string;
      bioMelacoOuEmendas?: string;
    };
    tabelaParametros: {
      phIdeal: string;
      frequenciaRega: string;
      dosagemVeg: string;
      dosagemFlora: string;
      dificuldade: string;
    };
    dicaMestre: string;
  };
}

const artigosData: ArtigoSubstrato[] = [
  {
    id: 'coco-mix-inerte',
    categoria: 'inerte',
    categoriaLabel: '100% Inerte — BIOFLOW Coco Mix',
    badgeCor: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    titulo: 'BIOFLOW Coco Mix (50% Fibra de Coco + 40% Perlita): Hidroponia Passiva & Alta Velocidade',
    resumo: 'Substrato inerte profissional lavado e com pH estabilizado. Aeração extrema com fertirrigação regular em µS/cm.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'O BIOFLOW Coco Mix é formulado com 50% de Bio-Fibra (fibra de coco granulada lavada e dessalinizada) e 50% de Bio-Perlita expandida mineral. Um meio inerte, estéril e de altíssima aeração.',
      composicaoExata: '60% Fibra de Coco Granulada Lavada + 40% Bio-Perlita Grossa Expandida.',
      mecanicaSolo: 'Não retém nutrientes nativos: a planta recebe minerais e oxigênio diretamente pela solução nutritiva em cada rega. Ideal para manejo com condutivímetro calibrado em µS/cm.',
      pontosFortes: [
        'Enraizamento e arranque vegetativo ultrarrápidos com resposta imediata.',
        'Desenvolvimento contínuo: 1200 a 1400 µS/cm na vegetação e 1800 a 2200 µS/cm na floração.',
        'Fibra dessalinizada com pH estabilizado (5.8 a 6.2).',
        'Facilidade total para lavagem de raízes (flush) e controle do runoff.'
      ],
      pontosAtencao: [
        'Zero reserva mineral nativa: exige fertirrigação constante em todas as regas.',
        'Requer regas frequentes (diárias ou a cada 2 dias) mantendo o vaso levemente úmido.'
      ],
      protocoloBioflow: {
        bioStart: 'Mudas e enraizamento: 20 ml / 1L (600 - 800 µS/cm). Vegetativo: 20 ml / 1L de reforço.',
        bioGreen: 'Fase vegetativa: 40 ml / 1L de água (alcançando 1200 - 1400 µS/cm).',
        bioPotassium: 'Fase de floração: 40 a 50 ml / 1L de água (alcançando 1800 - 2200 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias',
        dosagemVeg: '40ml Bio-Green (1200-1400 µS/cm)',
        dosagemFlora: '50ml Bio-Potassium (1800-2200 µS/cm)',
        dificuldade: 'Intermediário / Avançado (Hidroponia)'
      }
  },
  {
    id: 'biomix-semi-inerte',
    categoria: 'semi-inerte',
    categoriaLabel: 'Substrato Bio-Mix Rico em Húmus',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'Substrato Bio-Mix Rico em Húmus (Fibra de coco + Perlita + Casca de Arroz) + Húmus: O Equilíbrio Perfeito',
    resumo: '50% Fibra de Coco, 30% Perlita e 10% Casca de Arroz Carbonizada. Combinado com Húmus de Minhoca para excelente retenção e aeração.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O balanço exato entre a retenção da fibra de coco, a oxigenação da perlita e o aporte de sílica e drenagem da casca de arroz carbonizada.',
      composicaoExata: '50% Fibra de Coco, 30% Perlita e 10% Casca de Arroz Carbonizada 10% Húmus de alta qualidade',
      mecanicaSolo: 'A fibra de coco e o húmus mantêm um tampão biológico estável. A casca de arroz carbonizada fornece sílica orgânica que fortalece as paredes celulares dos caules.',
      pontosFortes: [
        'Excelente capacidade de retenção sem risco de compactação.',
        'Presença de sílica vegetal nativa que aumenta a resistência térmica e estrutural.',
        'Manejo equilibrado em µS/cm: 800-1200 µS/cm na vegetação e 1200-1600 µS/cm na floração.',
        'Muito tolerante e fácil de conduzir para qualquer nível de cultivador.'
      ],
      pontosAtencao: [
        'Respeitar o ciclo de rega deixando a camada superficial do vaso secar levemente antes de regar novamente.'
      ],
      protocoloBioflow: {
        bioStart: '20 ml / 1L de água na germinação/mudas (500 - 700 µS/cm).',
        bioGreen: '30 a 40 ml / 1L de água no vegetativo (1000 - 1200 µS/cm).',
        bioPotassium: '40 a 50 ml / 1L de água nos botões florais e engorda (1600 - 2000 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.5 (Vegetação & Flores e Frutos)',
        frequenciaRega: '1x a cada 2 regas',
        dosagemVeg: '30-40ml Bio-Green (1000-1200 µS/cm)',
        dosagemFlora: '40-50ml Bio-Potassium (1600-2000 µS/cm)',
        dificuldade: 'Iniciante / Intermediário'
      }
  },
  {
    id: 'super-solo-bioflow',
    categoria: 'super-soil',
    categoriaLabel: 'Super Solo Completo — Living Soil',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Vivo BIOFLOW: Húmus de Alta qualidade, Bokashi Orgânico, Fibra de Coco, Turfa, Casca de arroz',
    resumo: 'Solo orgânico vivo completo. NA VEGETAÇÃO exige MENOS adubação líquida (solo pré-nutrido); NA FLORAÇÃO exige a MESMA DOSE do BioMix para engorda pesada.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo Vivo BIOFLOW é preparado misturando a base fofa do BioMix com emendas orgânicas maturadas de liberação lenta.'
      composicaoExata: 'Base: 50% BioMix + 20% Bokash Organico + 20% Turfa + 10% Perlita.',
      mecanicaSolo: 'REGRA DE MANEJO NUTRICIONAL:\n• NA VEGETAÇÃO: Fertilizante líquido (300 a 600 µS/cm), pois o solo já contém carga pesada de Nitrogênio da mamona/Bokashi. Rega-se focando no Bio-EM1 (10ml/L) + Bio-Melaço (5ml/L).\n• NA FLORAÇÃO: Vai IGUAL ao Solo Rico em Húmus (1600 a 2000 µS/cm com Bio-Potassium / Bio-Potassium), pois o consumo de Fósforo, Potássio e açúcares dispara no pico floral.',
      pontosFortes: [
        'Na vegetação: exige pouquíssimo fertilizante líquido, economizando insumos.',
        'Na floração: responde com peso e densidade espetaculares quando suplementado com Bio-Potassium líquido.',
        'Sabor e aroma incomparáveis de agricultura orgânica viva.'
      ],
      pontosAtencao: [
        'Usar obrigatoriamente água sem cloro para preservar os microrganismos benéficos.',
        'Não carregar no fertilizante de vegetação líquida para evitar excesso de nitrogênio.'
      ],
      protocoloBioflow: {
        bioStart: '20 ml / 1L nos transplantes para ancoragem sem choque de raiz.',
        bioGreen: 'DOSAGEM REDUZIDA NA VEG: Usar apenas de 0 a 10 ml/L se a planta pedir (300 - 600 µS/cm).',
        bioPotassium: 'DOSE CHEIA NA FLORA: 40 a 50 ml / 1L a partir da 5ª semana (800 - 1600 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água desclorada regulada)',
        frequenciaRega: 'Regas suaves mantendo a umidade constante',
        dosagemVeg: 'MENOS: Bio-EM1 (10ml) + Melaço (5ml) [300-600 µS/cm]',
        dosagemFlora: 'IGUAL: Bio-Potassium (40-50ml/L) [800-1600 µS/cm]',
        dificuldade: 'Avançado na montagem / Muito fácil na vegetação'
      },
      dicaMestre: 'Lembre-se do segredo do Super Solo: não force fertilizante de vegetação enquanto as folhas estiverem verde-escuras. Quando começar a floração, entre com o Bio-Potassium!'
  }
];

export default function BlogSubstratosClient() {
  const [filtro, setFiltro] = useState<string>('todos');
  const [artigoSelecionado, setArtigoSelecionado] = useState<ArtigoSubstrato | null>(artigosData[0]);

  const artigosFiltrados = filtro === 'todos' 
    ? artigosData 
    : artigosData.filter(a => a.categoria === filtro);

  return (
    <div style={{ background: '#071007', color: '#f1f5f9', minHeight: '100vh', paddingTop: 102, paddingBottom: 100, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header do Blog */}
        <div style={{ textAlign: 'center', marginBottom: 46 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 30, background: 'rgba(212, 168, 67, 0.1)', border: '1px solid rgba(212, 168, 67, 0.3)', marginBottom: 16 }}>
            <BookOpen size={16} color="#d4a843" />
            <span style={{ color: '#d4a843', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Enciclopédia Oficial BIOFLOW
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.8vw, 46px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15 }}>
            Solos, Substratos & Nutrição em µS/cm
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 760, margin: '14px auto 0', lineHeight: 1.6 }}>
            Aprenda a escolher e manejar o substrato ideal para o seu cultivo: do <strong>Coco Mix (100% Inerte)</strong> ao <strong>BioMix (Rico em Húmus)</strong> e ao <strong>Super Solo Vivo</strong>, com metas calibradas de condutividade em <strong>µS/cm</strong>.
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Artigos' },
            { id: 'inerte', label: 'Inerte (Coco Mix 50/50)' },
            { id: 'semi-inerte', label: 'Técnico (BioMix + Húmus)' },
            { id: 'super-soil', label: 'Super Solo Vivo (Living Soil)' },
            { id: 'condicionadores', label: 'Insumos & Bioestimulantes' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setFiltro(tab.id);
                const first = tab.id === 'todos' ? artigosData[0] : artigosData.find(a => a.categoria === tab.id);
                if (first) setArtigoSelecionado(first);
              }}
              style={{
                padding: '9px 18px',
                borderRadius: 30,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s',
                background: filtro === tab.id ? '#d4a843' : 'rgba(255,255,255,0.05)',
                color: filtro === tab.id ? '#071007' : 'rgba(255,255,255,0.85)',
                border: filtro === tab.id ? '1px solid #d4a843' : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TABELA COMPARATIVA DOS 3 TIPOS DE SUBSTRATO */}
        <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 16, padding: 22, marginBottom: 44, overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Activity size={20} color="#d4a843" />
            <h3 style={{ fontSize: 16, fontWeight: 800, margin: 0, color: '#fff' }}>
              Comparativo de Manejo Nutricional por Tipo de Substrato (µS/cm)
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 700 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#d4a843', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Tipo de Substrato</th>
                <th style={{ padding: '10px 8px' }}>Composição Base</th>
                <th style={{ padding: '10px 8px' }}>Manejo na VEGETAÇÃO</th>
                <th style={{ padding: '10px 8px' }}>Manejo na FLORAÇÃO</th>
                <th style={{ padding: '10px 8px' }}>µS/cm Vegetativo</th>
                <th style={{ padding: '10px 8px' }}>µS/cm Floração</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>1. Substrato Inerte (Coco Mix)</td>
                <td style={{ padding: '12px 8px' }}>50% Coco + 50% Perlita</td>
                <td style={{ padding: '12px 8px' }}>Fertirrigação cheia contínua</td>
                <td style={{ padding: '12px 8px' }}>Fertirrigação cheia contínua</td>
                <td style={{ padding: '12px 8px', color: '#60a5fa', fontWeight: 800 }}>1200 - 1400 µS/cm</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>1800 - 2200 µS/cm</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#4ade80' }}>2. Solo Rico em Húmus (BioMix)</td>
                <td style={{ padding: '12px 8px' }}>Turfa + Perlita + Arroz + 30% Húmus</td>
                <td style={{ padding: '12px 8px' }}>Adubação média regular</td>
                <td style={{ padding: '12px 8px' }}>Adubação regular líquida</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 800 }}>1000 - 1200 µS/cm</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>1600 - 2000 µS/cm</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>3. Super Solo Vivo (Living Soil)</td>
                <td style={{ padding: '12px 8px' }}>BioMix + Húmus + Bokashi + Mamona + Algas</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 700 }}>MENOS fertilizante (Solo pré-nutrido)</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 700 }}>IGUAL ao solo rico (Dose cheia)</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 800 }}>300 - 600 µS/cm</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>1600 - 2000 µS/cm</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Layout do Artigo */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 26 }}>
          
          {/* Coluna Esquerda: Cards de Navegação */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {artigosFiltrados.map((artigo) => {
              const isSelected = artigoSelecionado?.id === artigo.id;
              return (
                <div
                  key={artigo.id}
                  onClick={() => setArtigoSelecionado(artigo)}
                  style={{
                    background: isSelected ? 'rgba(212, 168, 67, 0.09)' : 'rgba(255, 255, 255, 0.02)',
                    border: isSelected ? '2px solid #d4a843' : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 14,
                    padding: 20,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <span style={{ fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 12, background: artigo.badgeCor.bg, color: artigo.badgeCor.text, border: `1px solid ${artigo.badgeCor.border}` }}>
                      {artigo.categoriaLabel}
                    </span>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                      {artigo.tempoLeitura}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 17, fontWeight: 800, color: '#ffffff', marginBottom: 8, lineHeight: 1.3 }}>
                    {artigo.titulo}
                  </h3>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, margin: 0 }}>
                    {artigo.resumo}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, color: '#d4a843', fontSize: 13, fontWeight: 700 }}>
                    <span>Ver protocolo e dosagens em µS/cm</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Coluna Direita: Detalhamento Completo */}
          {artigoSelecionado && (
            <div style={{ background: 'rgba(15, 28, 15, 0.85)', border: '1px solid rgba(212, 168, 67, 0.3)', borderRadius: 16, padding: '28px 24px', height: 'fit-content' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#d4a843', fontSize: 12, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8 }}>
                <Microscope size={16} /> Protocolo Técnico BIOFLOW
              </div>

              <h2 style={{ fontSize: 21, fontWeight: 900, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                {artigoSelecionado.titulo}
              </h2>

              {/* Informação de Composição Exata */}
              <div style={{ background: 'rgba(212, 168, 67, 0.08)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 18, fontSize: 12 }}>
                <strong style={{ color: '#facc15' }}>Fórmula / Composição: </strong>
                <span style={{ color: 'rgba(255,255,255,0.9)' }}>{artigoSelecionado.conteudo.composicaoExata}</span>
              </div>

              {/* Box de Parâmetros Rápidos */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, background: 'rgba(0,0,0,0.45)', padding: 12, borderRadius: 10, marginBottom: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Faixa de pH</span>
                  <strong style={{ fontSize: 13, color: '#4ade80' }}>{artigoSelecionado.conteudo.tabelaParametros.phIdeal}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Dose Vegetativo</span>
                  <strong style={{ fontSize: 12, color: '#60a5fa' }}>{artigoSelecionado.conteudo.tabelaParametros.dosagemVeg}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Dose Floração</span>
                  <strong style={{ fontSize: 12, color: '#facc15' }}>{artigoSelecionado.conteudo.tabelaParametros.dosagemFlora}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Manejo</span>
                  <strong style={{ fontSize: 12, color: '#c084fc' }}>{artigoSelecionado.conteudo.tabelaParametros.dificuldade}</strong>
                </div>
              </div>

              {/* Seções de Texto */}
              <div style={{ marginBottom: 18 }}>
                <h4 style={{ fontSize: 14, fontWeight: 800, color: '#d4a843', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={15} /> Dinâmica Radicular & Propriedades Físicas
                </h4>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 8 }}>
                  {artigoSelecionado.conteudo.oQueE}
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, whiteSpace: 'pre-line' }}>
                  {artigoSelecionado.conteudo.mecanicaSolo}
                </p>
              </div>

              {/* Vantagens & Atenções */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 20 }}>
                <div style={{ background: 'rgba(34, 197, 94, 0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#4ade80', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <CheckCircle2 size={14} /> Vantagens Comprovadas
                  </span>
                  <ul style={{ margin: 0, paddingLeft: 14, fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.45 }}>
                    {artigoSelecionado.conteudo.pontosFortes.map((ponto, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{ponto}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: 'rgba(239, 68, 68, 0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#f87171', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <AlertTriangle size={14} /> Cuidados no Manejo
                  </span>
                  <ul style={{ margin: 0, paddingLeft: 14, fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.45 }}>
                    {artigoSelecionado.conteudo.pontosAtencao.map((ponto, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{ponto}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Aplicação da Linha de Fertilizantes e Inoculantes BIOFLOW */}
              <div style={{ background: 'rgba(212, 168, 67, 0.05)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <h4 style={{ fontSize: 13, fontWeight: 800, color: '#facc15', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} /> Protocolo de Aplicação de Produtos BIOFLOW
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                  <div style={{ borderLeft: '3px solid #60a5fa', paddingLeft: 10 }}>
                    <strong style={{ color: '#60a5fa' }}>Bio-Start® (Enraizamento & Clones):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioStart}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #4ade80', paddingLeft: 10 }}>
                    <strong style={{ color: '#4ade80' }}>Bio-Green® / Veg (Vegetação & Biomassa):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioGreen}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #facc15', paddingLeft: 10 }}>
                    <strong style={{ color: '#facc15' }}>Bio-Potassium® / Flora (Floração & Frutificação):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioPotassium}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #c084fc', paddingLeft: 10 }}>
                    <strong style={{ color: '#c084fc' }}>Bio-EM1 (Ativador Microbiológico):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioEM1}</span>
                  </div>
                  {artigoSelecionado.conteudo.protocoloBioflow.bioMelacoOuEmendas && (
                    <div style={{ borderLeft: '3px solid #fb923c', paddingLeft: 10 }}>
                      <strong style={{ color: '#fb923c' }}>Bio-Melaço / Emendas Orgânicas:</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioMelacoOuEmendas}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Dica de Mestre */}
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(0,0,0,0.5)', border: '1px dashed rgba(212, 168, 67, 0.4)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Cpu size={16} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: '#fef08a', margin: 0, lineHeight: 1.45 }}>
                  <strong>Dica de Mestre BIOFLOW:</strong> {artigoSelecionado.conteudo.dicaMestre}
                </p>
              </div>

            </div>
          )}

        </div>

      </div>

      <WhatsAppButton />
    </div>
  );
}
