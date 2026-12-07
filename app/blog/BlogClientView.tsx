// app/blog/BlogClientView.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  categoria: 'inerte' | 'semi-inerte' | 'super-soil';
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
    id: 'fibra-coco-perlita-inerte',
    categoria: 'inerte',
    categoriaLabel: '100% Inerte — Fibra de Coco & Perlita',
    badgeCor: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    titulo: 'Fibra de Coco e Perlita (50/50): Hidroponia Passiva & Alta Velocidade',
    resumo: 'Substrato inerte profissional lavado e com pH estabilizado (5.8 – 6.2). Aeração extrema com controle nutricional total no protocolo oficial de 16 semanas em µS/cm.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'Formulado com 50% de Fibra de Coco Granulada Lavada e Dessalinizada e 50% de Bio-Perlita Expandida Mineral. Um meio inerte, estéril e livre de patógenos com aeração radicular superior.',
      composicaoExata: '50% Fibra de Coco Granulada Lavada + 50% Bio-Perlita Expandida Grossa (Zero reserva salina nativa).',
      mecanicaSolo: 'Não retém nutrientes nativos: a planta recebe minerais e oxigênio diretamente pela solução organomineral em todas as regas. Exige fertirrigação contínua acompanhando as 16 semanas do protocolo.',
      pontosFortes: [
        'Enraizamento e arranque vegetativo ultrarrápidos com resposta biológica imediata.',
        'Manejo de alta precisão em µS/cm: 1000 a 1600 µS/cm no vegetativo e 1600 a 2200 µS/cm no pico floral.',
        'Fibra de coco dessalinizada com pH estabilizado (5.8 a 6.2).',
        'Facilidade para limpeza do substrato com água pura nas semanas 14, 15 e 16 do ciclo.'
      ],
      pontosAtencao: [
        'Zero reserva mineral nativa: exige fertirrigação constante em todas as regas do ciclo.',
        'Requer regas frequentes (diárias ou a cada 2 dias) mantendo o substrato levemente úmido e bem drenado.'
      ],
      protocoloBioflow: {
        bioStart: 'S1: 10ml/L | S2: 20ml/L | S3-S4: 40ml/L | S5-S6: 20ml/L | S7-S12: 10ml/L | S13-S16: 0ml/L.',
        bioGreen: 'S1: 0ml | S2: 10ml/L | S3: 20ml/L | S4-S6: 40ml/L | S7: 20ml/L | S8-S9: 10ml/L | S10: 5ml/L | S11-S16: 0ml/L.',
        bioPotassium: 'S1-S8: 0ml | S9: 20ml/L | S10: 40ml/L | S11-S12: 60ml/L | S13: 80ml/L (Pico) | S14-S16: 0ml/L.'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias (100% fertirrigado)',
        dosagemVeg: 'Bio-Green até 40 mL/L (S4-S6) [1200-1600 µS/cm]',
        dosagemFlora: 'Bio-Potassium até 80 mL/L (S13) [1800-2200 µS/cm]',
        dificuldade: 'Intermediário / Avançado (Hidroponia Passiva)'
      },
      dicaMestre: 'Na fibra de coco e perlita, nunca regue com água pura desprovida de nutrientes durante a fase ativa. Mantenha a calda ajustada nas 16 semanas conforme o cronograma oficial.'
    }
  },
  {
    id: 'substrato-rico-humus',
    categoria: 'semi-inerte',
    categoriaLabel: 'Semi-Inerte — Substrato Rico em Húmus',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'Substrato Rico (BioMix + 20% Húmus Puro de Minhoca)',
    resumo: '40% Turfa/Fibra de Coco, 30% Perlita, 10% Casca de Arroz Carbonizada e 20% Húmus de Minhoca. O equilíbrio perfeito com redução de -5 mL/L no Bio-Green®.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O Substrato Rico Bioflow combina a estrutura leve da turfa e perlita com a aeração e sílica da casca de arroz carbonizada e o aporte bioativo do húmus de minhoca.',
      composicaoExata: '40% Turfa / Fibra de Coco + 30% Perlita + 10% Casca de Arroz Carbonizada (SiO2) + 20% Húmus Puro de Minhoca.',
      mecanicaSolo: 'A fração de 20% de húmus atua como tampão microbiológico e reservatório orgânico, permitindo desconto de -5 mL/L no Bio-Green® e regas intercaladas com água pura.',
      pontosFortes: [
        'Excelente retenção hídrica com porosidade constante sem risco de compactação.',
        'Silício orgânico da casca de arroz que fortalece hastes, caules e resistência térmica.',
        'Economia de insumos: desconto fixo de -5 mL/L no Bio-Green® no vegetativo.',
        'Meio altamente tolerante e fácil de manejar em vasos de qualquer porte.'
      ],
      pontosAtencao: [
        'Respeite o ciclo de secagem parcial do vaso antes da próxima irrigação.',
        'Intercale as regas: 1 fertirrigação com a linha BIOFLOW e 1 rega com água pura desclorada.'
      ],
      protocoloBioflow: {
        bioStart: 'S1: 10ml/L | S2: 20ml/L | S3-S4: 40ml/L | S5-S6: 20ml/L | S7-S12: 10ml/L | S13-S16: 0ml/L.',
        bioGreen: 'S1: 0ml | S2: 5ml/L | S3: 15ml/L | S4-S6: 35ml/L (-5ml) | S7: 15ml/L | S8-S9: 5ml/L | S10-S16: 0ml/L.',
        bioPotassium: 'S1-S8: 0ml | S9: 20ml/L | S10: 40ml/L | S11-S12: 60ml/L | S13: 80ml/L | S14-S16: 0ml/L.'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.5 (Veg & Flora)',
        frequenciaRega: 'A cada 2 a 3 dias (intercalando com água pura)',
        dosagemVeg: 'Bio-Green até 35 mL/L (S4-S6) [1000-1400 µS/cm]',
        dosagemFlora: 'Bio-Potassium até 80 mL/L (S13) [1600-2000 µS/cm]',
        dificuldade: 'Iniciante / Intermediário (Muito tolerante)'
      },
      dicaMestre: 'No Substrato Rico, a presença de húmus reduz a necessidade de adubações diárias. Alterne entre uma rega com a calda e uma rega com água limpa para manter o meio limpo e ativo.'
    }
  },
  {
    id: 'super-solo-bioflow',
    categoria: 'super-soil',
    categoriaLabel: 'Super Solo Completo — Solo Vivo',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Vivo BIOFLOW: Húmus, Esterco Compostado, Torta de Mamona & Biochar',
    resumo: 'Substrato orgânico completo enriquecido de liberação gradual. Redução de -10 mL/L no Bio-Green® na vegetação e dose cheia de Bio-Potassium® na floração.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo Vivo BIOFLOW é montado sobre a base aerada de turfa e perlita com adição de esterco avícola compostado, torta de mamona proteica, húmus puro e carvão vegetal ativado (Biochar).',
      composicaoExata: 'Base Aerada + Húmus de Minhoca + Esterco Avícola Compostado + Torta Vegetal de Mamona + Biochar Ativado.',
      mecanicaSolo: 'As emendas de liberação gradual fornecem nitrogênio e minerais continuamente. Exige desconto fixo de -10 mL/L no Bio-Green® no vegetativo e carga cheia de Bio-Potassium® na floração.',
      pontosFortes: [
        'Vegetação simplificada com consumo reduzido de fertilizantes líquidos.',
        'Realce natural do perfume das flores, óleos essenciais e sabor autêntico dos frutos.',
        'Ação supressora natural contra pragas e nematoides via mamona e biochar.',
        'Rico em biomassa viva que mantém a fertilidade por longos períodos.'
      ],
      pontosAtencao: [
        'VEGETAÇÃO: Aplique Bio-Green® em dose reduzida (-10 mL/L) para não escurecer demais as folhas.',
        'FLORAÇÃO: O consumo de Potássio dispara no pico (Semana 13 com 80 mL/L de Bio-Potassium®).'
      ],
      protocoloBioflow: {
        bioStart: 'S1: 10ml/L | S2: 20ml/L | S3-S4: 40ml/L | S5-S6: 20ml/L | S7-S12: 10ml/L | S13-S16: 0ml/L.',
        bioGreen: 'S1-S2: 0ml | S3: 10ml/L | S4-S6: 30ml/L (-10ml) | S7: 10ml/L | S8-S16: 0ml/L.',
        bioPotassium: 'S1-S8: 0ml | S9: 20ml/L | S10: 40ml/L | S11-S12: 60ml/L | S13: 80ml/L | S14-S16: 0ml/L.'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água desclorada regulada)',
        frequenciaRega: 'Regas suaves mantendo a umidade constante do vaso',
        dosagemVeg: 'Bio-Green até 30 mL/L (S4-S6) [600-800 µS/cm]',
        dosagemFlora: 'Bio-Potassium até 80 mL/L (S13) [1400-1800 µS/cm]',
        dificuldade: 'Prático e eficiente'
      },
      dicaMestre: 'No Super Solo Vivo, a regra é clara: na vegetação, aplique pouca adubação líquida de crescimento. Na floração, o consumo de potássio dispara e você deve entrar com a bombona Bio-Potassium® até 80 mL/L no pico!'
    }
  }
];

const PRODUTOS_POR_ARTIGO: Record<
  string,
  { titulo: string; itens: { nome: string; subtitulo: string; href: string }[] }
> = {
  'fibra-coco-perlita-inerte': {
    titulo: 'Insumos Recomendados para Cultivo Inerte (50/50)',
    itens: [
      { nome: 'Fibra de Coco & Perlita 50/50', subtitulo: 'Substrato base inerte lavado', href: '/produto/23599409706' },
      { nome: 'PLUG Enraizador Lã de Rocha', subtitulo: 'Mudas e clones estéreis', href: '/produto/58224280842' },
      { nome: 'Bio-Start® (Enraizamento)', subtitulo: 'Extrato de algas marinhas', href: '/produto/58206317707' },
      { nome: 'Bio-Green® (Vegetação)', subtitulo: 'Organomineral rico em N', href: '/produto/58256489886' },
      { nome: 'Bio-Potassium® (Floração)', subtitulo: 'Potássio e bioativadores', href: '/produto/58256489392' },
    ],
  },
  'substrato-rico-humus': {
    titulo: 'Insumos Recomendados para Substrato Rico (-5 mL/L Veg)',
    itens: [
      { nome: 'Substrato Rico com Húmus', subtitulo: 'Pronto com 20% de húmus', href: '/produto/58257070448' },
      { nome: 'Substrato BioMix', subtitulo: 'Turfa, perlita e casca de arroz', href: '/produto/58256436680' },
      { nome: 'Húmus de Minhoca Puro', subtitulo: 'Reserva biológica natural', href: '/produto/58206771793' },
      { nome: 'Bio-Green® (Vegetação)', subtitulo: 'Dose reduzida (-5 mL/L)', href: '/produto/58256489886' },
      { nome: 'Bio-Potassium® (Floração)', subtitulo: 'Carga completa na floração', href: '/produto/58256489392' },
    ],
  },
  'super-solo-bioflow': {
    titulo: 'Insumos Recomendados para Super Solo Vivo (-10 mL/L Veg)',
    itens: [
      { nome: 'Super-Solo Completo (Solo Vivo)', subtitulo: 'Base orgânica pré-nutrida', href: '/produto/23299389409' },
      { nome: 'Bio-Inoculante EM1', subtitulo: 'Microorganismos eficazes', href: '/produto/58256234535' },
      { nome: 'Bio-Melaço de Cana', subtitulo: 'Alimento para a microbiota', href: '/produto/58206330358' },
      { nome: 'Torta de Mamona Orgânica', subtitulo: 'Nitrogênio de liberação lenta', href: '/produto/58222090745' },
      { nome: 'Bio-Potassium® (Floração)', subtitulo: 'Explosão floral e aroma', href: '/produto/58256489392' },
    ],
  },
};

export default function BlogClientView() {
  const [filtro, setFiltro] = useState<string>('todos');
  const [artigoSelecionado, setArtigoSelecionado] = useState<ArtigoSubstrato | null>(artigosData[0]);

  const artigosFiltrados = filtro === 'todos' 
    ? artigosData 
    : artigosData.filter(a => a.categoria === filtro);

  return (
    <div style={{ background: '#071007', color: '#f1f5f9', minHeight: '100vh', paddingTop: 100, paddingBottom: 100 }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header do Blog */}
        <div style={{ textAlign: 'center', marginBottom: 46 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 30, background: 'rgba(212, 168, 67, 0.1)', border: '1px solid rgba(212, 168, 67, 0.3)', marginBottom: 16 }}>
            <BookOpen size={16} color="#d4a843" />
            <span style={{ color: '#d4a843', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Enciclopédia & Guia Oficial BIOFLOW
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.8vw, 46px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15 }}>
            Manejo dos Solos & Formulatória Organomineral
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 720, margin: '14px auto 0', lineHeight: 1.6 }}>
            Aprenda o manejo técnico exato para o protocolo de 16 semanas nos 3 solos da BIOFLOW: do <strong>Fibra de Coco e Perlita</strong> inerte ao <strong>Substrato Rico</strong> e <strong>Super Solo Vivo</strong>, utilizando <strong>Bio-Start®</strong>, <strong>Bio-Green®</strong> e <strong>Bio-Potassium®</strong>.
          </p>
        </div>

        {/* COMPOSIÇÃO TÉCNICA DAS BOMBONAS */}
        <div style={{ background: 'rgba(13, 36, 16, 0.85)', border: '1px solid rgba(212, 168, 67, 0.3)', borderRadius: 18, padding: 24, marginBottom: 40 }}>
          <h3 style={{ fontSize: 18, fontWeight: 900, color: '#facc15', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={20} color="#d4a843" /> Formulação Técnica Protegida BIOFLOW®
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            
            <div style={{ background: 'rgba(0,0,0,0.4)', padding: 16, borderRadius: 12, border: '1px solid rgba(96, 165, 250, 0.25)' }}>
              <h4 style={{ color: '#60a5fa', fontSize: 14, fontWeight: 800, margin: '0 0 8px' }}>🟢 Bio-Start® (Enraizamento & Arranque)</h4>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', margin: 0, lineHeight: 1.5 }}>
                • <strong>Ácidos Húmicos & Fúlvicos Solúveis</strong> (Complexantes de alta pureza)<br />
                • <strong>Matriz Fitoativa</strong> (Extrato concentrado de <em>Aloe barbadensis</em>)<br />
                • <strong>Fósforo Mineral Bio-Assimilável</strong> (P₂O₅ Ortofosfato Solúvel)<br />
                • <strong>Complexo Biofermentado de Carbono Solúvel</strong> (Polissacarídeos e metabólitos biológicos)
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.4)', padding: 16, borderRadius: 12, border: '1px solid rgba(74, 222, 128, 0.25)' }}>
              <h4 style={{ color: '#4ade80', fontSize: 14, fontWeight: 800, margin: '0 0 8px' }}>🌿 Bio-Green® (Vegetação & Biomassa)</h4>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', margin: 0, lineHeight: 1.5 }}>
                • <strong>Nitrogênio Orgânico Proteico Vegetal</strong> (Rico em peptídeos de farelo de mamona)<br />
                • <strong>Extratos Húmicos & Fúlvicos Selecionados</strong> (Agentes quelantes naturais)<br />
                • <strong>Fonte Mineral Magnésica</strong> (Sulfato de Magnésio - MgSO₄)<br />
                • <strong>Matriz Orgânica Humificada</strong> & Complexo Carbônico de Biofermentação
              </p>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.4)', padding: 16, borderRadius: 12, border: '1px solid rgba(250, 204, 21, 0.25)' }}>
              <h4 style={{ color: '#facc15', fontSize: 14, fontWeight: 800, margin: '0 0 8px' }}>🌺 Bio-Potassium® (Floração Plena & Frutificação)</h4>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', margin: 0, lineHeight: 1.5 }}>
                • <strong>Matriz Mineral Solúvel PK Purificada</strong> (Monofosfato Potássico Solúvel - KH₂PO₄)<br />
                • <strong>Extrato Mineral Vegetal Purificado</strong> (Potássio Vegetal e Silício Solúvel - SiO₂)<br />
                • <strong>Bio-Conversor Carbônico de Maturação</strong> (Carboidratos redutores e açúcares complexos)
              </p>
            </div>

          </div>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Solos' },
            { id: 'inerte', label: 'Inerte (Fibra de Coco & Perlita)' },
            { id: 'semi-inerte', label: 'Substrato Rico (BioMix -5ml Veg)' },
            { id: 'super-soil', label: 'Super Solo Vivo (-10ml Veg)' },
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

        {/* Tabela Comparativa dos Substratos BIOFLOW */}
        <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(212, 168, 67, 0.2)', borderRadius: 16, padding: 22, marginBottom: 44, overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Activity size={20} color="#d4a843" />
            <h3 style={{ fontSize: 15, fontWeight: 800, margin: 0, color: '#fff' }}>
              Resumo do Protocolo de 16 Semanas por Tipo de Substrato
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 640 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#d4a843', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Substrato BIOFLOW</th>
                <th style={{ padding: '10px 8px' }}>Regra no Bio-Green® (Veg)</th>
                <th style={{ padding: '10px 8px' }}>Pico Bio-Green® (S4-S6)</th>
                <th style={{ padding: '10px 8px' }}>Pico Bio-Potassium® (S13)</th>
                <th style={{ padding: '10px 8px' }}>Água Pura (S14-S16)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>Fibra de Coco e Perlita (Inerte)</td>
                <td style={{ padding: '12px 8px' }}>Dose Base Tabela</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 800 }}>40 mL/L</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>80 mL/L</td>
                <td style={{ padding: '12px 8px' }}>Água Pura Desclorada</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#4ade80' }}>Substrato Rico (BioMix)</td>
                <td style={{ padding: '12px 8px' }}>Desconto de -5 mL/L</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 800 }}>35 mL/L</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>80 mL/L</td>
                <td style={{ padding: '12px 8px' }}>Água Pura Desclorada</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>Super Solo Completo (Solo Vivo)</td>
                <td style={{ padding: '12px 8px' }}>Desconto de -10 mL/L</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 800 }}>30 mL/L</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 800 }}>80 mL/L</td>
                <td style={{ padding: '12px 8px' }}>Água Pura Desclorada</td>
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
                    <span style={{ fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 12, background: artigo.badgeCor.bg, color: artigo.badgeCor.text, border: artigo.badgeCor.border }}>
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
                    <span>Ver protocolo técnico de 16 semanas</span>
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
                <Microscope size={16} /> Ficha Técnica & Protocolo de 16 Semanas
              </div>

              <h2 style={{ fontSize: 21, fontWeight: 900, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                {artigoSelecionado.titulo}
              </h2>

              {/* Informação de Composição Exata */}
              <div style={{ background: 'rgba(212, 168, 67, 0.08)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 18, fontSize: 12 }}>
                <strong style={{ color: '#facc15' }}>Composição do Substrato: </strong>
                <span style={{ color: 'rgba(255,255,255,0.9)' }}>{artigoSelecionado.conteudo.composicaoExata}</span>
              </div>

              {/* Box de Parâmetros Rápidos */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, background: 'rgba(0,0,0,0.45)', padding: 12, borderRadius: 10, marginBottom: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Faixa de pH</span>
                  <strong style={{ fontSize: 13, color: '#4ade80' }}>{artigoSelecionado.conteudo.tabelaParametros.phIdeal}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Pico Vegetativo</span>
                  <strong style={{ fontSize: 12, color: '#60a5fa' }}>{artigoSelecionado.conteudo.tabelaParametros.dosagemVeg}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Pico Floração (S13)</span>
                  <strong style={{ fontSize: 12, color: '#facc15' }}>{artigoSelecionado.conteudo.tabelaParametros.dosagemFlora}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Perfil</span>
                  <strong style={{ fontSize: 12, color: '#c084fc' }}>{artigoSelecionado.conteudo.tabelaParametros.dificuldade}</strong>
                </div>
              </div>

              {/* Seções de Texto */}
              <div style={{ marginBottom: 18 }}>
                <h4 style={{ fontSize: 14, fontWeight: 800, color: '#d4a843', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={15} /> Estrutura & Dinâmica Radicular
                </h4>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 8 }}>
                  {artigoSelecionado.conteudo.oQueE}
                </p>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                  {artigoSelecionado.conteudo.mecanicaSolo}
                </p>
              </div>

              {/* Vantagens & Atenções */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, marginBottom: 20 }}>
                <div style={{ background: 'rgba(34, 197, 94, 0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#4ade80', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <CheckCircle2 size={14} /> Vantagens no Cultivo
                  </span>
                  <ul style={{ margin: 0, paddingLeft: 14, fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.45 }}>
                    {artigoSelecionado.conteudo.pontosFortes.map((ponto, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{ponto}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: 'rgba(239, 68, 68, 0.06)', padding: 12, borderRadius: 10, border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                  <span style={{ fontSize: 12, fontWeight: 800, color: '#f87171', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                    <AlertTriangle size={14} /> Atenção no Manejo
                  </span>
                  <ul style={{ margin: 0, paddingLeft: 14, fontSize: 12, color: 'rgba(255,255,255,0.75)', lineHeight: 1.45 }}>
                    {artigoSelecionado.conteudo.pontosAtencao.map((ponto, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{ponto}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Aplicação da Linha de Fertilizantes BIOFLOW */}
              <div style={{ background: 'rgba(212, 168, 67, 0.05)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <h4 style={{ fontSize: 13, fontWeight: 800, color: '#facc15', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} /> Dosagens das Bombonas BIOFLOW® (16 Semanas)
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                  <div style={{ borderLeft: '3px solid #60a5fa', paddingLeft: 10 }}>
                    <strong style={{ color: '#60a5fa' }}>Bio-Start® (Enraizamento):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioStart}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #4ade80', paddingLeft: 10 }}>
                    <strong style={{ color: '#4ade80' }}>Bio-Green® (Vegetação):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioGreen}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #facc15', paddingLeft: 10 }}>
                    <strong style={{ color: '#facc15' }}>Bio-Potassium® (Floração):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioPotassium}</span>
                  </div>
                </div>
              </div>

              {/* Dica de Mestre */}
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(0,0,0,0.5)', border: '1px dashed rgba(212, 168, 67, 0.4)', display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 18 }}>
                <Cpu size={16} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: '#fef08a', margin: 0, lineHeight: 1.45 }}>
                  <strong>Dica do Cultivador:</strong> {artigoSelecionado.conteudo.dicaMestre}
                </p>
              </div>

              {/* Produtos Recomendados (Linkagem Interna HTML) */}
              {PRODUTOS_POR_ARTIGO[artigoSelecionado.id] && (
                <div style={{ background: 'rgba(34, 197, 94, 0.06)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: 12, padding: 16 }}>
                  <h4 style={{ fontSize: 13, fontWeight: 800, color: '#4ade80', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Sprout size={15} /> {PRODUTOS_POR_ARTIGO[artigoSelecionado.id].titulo}
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 8, marginBottom: 12 }}>
                    {PRODUTOS_POR_ARTIGO[artigoSelecionado.id].itens.map((prod) => (
                      <Link
                        key={prod.href}
                        href={prod.href}
                        style={{
                          display: 'block',
                          padding: '9px 11px',
                          borderRadius: 8,
                          background: 'rgba(0,0,0,0.35)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          textDecoration: 'none',
                        }}
                      >
                        <div style={{ fontSize: 12, fontWeight: 800, color: '#ffffff', marginBottom: 2 }}>
                          {prod.nome} →
                        </div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                          {prod.subtitulo}
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, fontSize: 12 }}>
                    <Link href="/guia-cultivo" style={{ color: '#facc15', fontWeight: 700, textDecoration: 'underline' }}>
                      Ver tabela completa de 16 semanas
                    </Link>
                    <Link href="/calculadora" style={{ color: '#60a5fa', fontWeight: 700, textDecoration: 'underline' }}>
                      Calcular dosagem na Calculadora
                    </Link>
                    <Link href="/produtos" style={{ color: '#4ade80', fontWeight: 700, textDecoration: 'underline' }}>
                      Explorar catálogo completo
                    </Link>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Hub de Links Diretos para Rastreamento & Navegação Rápida */}
        <div style={{ marginTop: 40, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '22px 24px' }}>
          <h3 style={{ fontSize: 15, fontWeight: 800, color: '#d4a843', margin: '0 0 12px' }}>
            Atalhos Diretos para Produtos &amp; Ferramentas BIOFLOW®
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {[
              { label: 'Fibra de Coco & Perlita 50/50', href: '/produto/23599409706' },
              { label: 'Substrato Rico com Húmus', href: '/produto/58257070448' },
              { label: 'Super-Solo Vivo Completo', href: '/produto/23299389409' },
              { label: 'Substrato BioMix', href: '/produto/58256436680' },
              { label: 'Bio-Start® Enraizador', href: '/produto/58206317707' },
              { label: 'Bio-Green® Vegetação', href: '/produto/58256489886' },
              { label: 'Bio-Potassium® Floração', href: '/produto/58256489392' },
              { label: 'Guia de Cultivo (16 Semanas)', href: '/guia-cultivo' },
              { label: 'Calculadora Nutricional', href: '/calculadora' },
              { label: 'Catálogo Completo', href: '/produtos' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#e2e8f0',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  padding: '6px 12px',
                  borderRadius: 999,
                  textDecoration: 'none',
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

      </div>

      <WhatsAppButton />
    </div>
  );
}
