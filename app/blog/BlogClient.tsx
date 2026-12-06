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
    categoriaLabel: '100% Inerte — BIOFLOW Substrato Hidroponia Fibra de coco e perlita',
    badgeCor: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    titulo: 'BIOFLOW Substrato Hidroponia Fibra de coco e perlita (50% Fibra de Coco + 50% Bio-Perlita): Hidroponia Passiva & Alta Velocidade',
    resumo: 'Substrato inerte profissional lavado e com pH estabilizado. Aeração extrema com fertirrigação regular em µS/cm.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'O BIOFLOW Substrato Hidroponia Fibra de coco e perlita é formulado com 50% de Bio-Fibra (fibra de coco granulada lavada e dessalinizada) e 50% de Bio-Perlita expandida mineral. Um meio inerte, estéril e de altíssima aeração.',
      composicaoExata: '50% Fibra de Coco Granulada Lavada + 50% Bio-Perlita Grossa Expandida.',
      mecanicaSolo: 'Não retém nutrientes nativos: a planta recebe minerais e oxigênio diretamente pela solução nutritiva em cada rega. Ideal para manejo com condutivímetro calibrado em µS/cm.',
      pontosFortes: [
        'Enraizamento e arranque vegetativo ultrarrápidos com resposta imediata.',
        'Desenvolvimento contínuo: 1200 a 1400 µS/cm na vegetação e 1800 a 2200 µS/cm na floração.',
        'Fibra dessalinizada com pH estabilizado (5.8 a 6.2).',
        'Facilidade total para limpeza do substrato com água pura e controle da drenagem do vaso.'
      ],
      pontosAtencao: [
        'Zero reserva mineral nativa: exige fertirrigação constante em todas as regas.',
        'Requer regas frequentes (diárias ou a cada 2 dias) mantendo o vaso levemente úmido.'
      ],
      protocoloBioflow: {
        bioStart: 'Mudas e enraizamento: 20 ml / 1L (600 - 800 µS/cm). Vegetativo: 20 ml / 1L de reforço.',
        bioGreen: 'Fase vegetativa: 40 ml / 1L de água (alcançando 1200 - 1400 µS/cm).',
        bioPotassium: 'Fase de floração: 40 a 50 ml / 1L de água (alcançando 1800 - 2200 µS/cm).',
        bioEM1: 'Inoculação microbiológica: 10 ml / 1L de água desclorada para povoar o coco inerte com bactérias benéficas.',
        bioMelacoOuEmendas: 'Bio-Melaço: 5 a 10 ml / 1L de água para alimentar a microbiota do Bio-EM1.'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias',
        dosagemVeg: '40ml Bio-Green (1200-1400 µS/cm)',
        dosagemFlora: '50ml Bio-Bloom (1800-2200 µS/cm)',
        dificuldade: 'Intermediário / Avançado (Hidroponia)'
      },
      dicaMestre: 'Na hidroponia passiva em fibra de coco, aplique o Bio-EM1 (10ml/L) + Bio-Melaço (5ml/L) semanalmente. Os microrganismos quelam os nutrientes da água e protegem o meio contra fungos patogênicos.'
    }
  },
  {
    id: 'biomix-semi-inerte',
    categoria: 'semi-inerte',
    categoriaLabel: 'Substrato Técnico — BIOFLOW BioMix',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'BIOFLOW BioMix (Turfa + Perlita + Casca de Arroz) + Húmus: O Equilíbrio Perfeito',
    resumo: '50% Turfa de Sphagnum, 40% Bio-Perlita e 10% Casca de Arroz Carbonizada. Combinado com Húmus de Minhoca para excelente retenção e aeração.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O BioMix Bioflow cria o balanço exato entre a retenção de umidade da turfa de sphagnum, a oxigenação da perlita e o aporte de sílica e drenagem da casca de arroz carbonizada.',
      composicaoExata: '50% Bio-Turfa + 40% Bio-Perlita Grossa + 10% Bio-Arroz Carbon (adicionar 20% a 30% de Bio-Humus no vaso).',
      mecanicaSolo: 'A turfa e o húmus mantêm um tampão biológico estável. A casca de arroz carbonizada fornece sílica orgânica que fortalece as paredes celulares dos caules.',
      pontosFortes: [
        'Excelente capacidade de retenção sem risco de compactação.',
        'Presença de sílica vegetal nativa que aumenta a resistência térmica e estrutural.',
        'Manejo equilibrado em µS/cm: 1000-1200 µS/cm na vegetação e 1600-2000 µS/cm na floração.',
        'Muito tolerante e fácil de conduzir para qualquer nível de cultivador.'
      ],
      pontosAtencao: [
        'Respeitar o ciclo de rega deixando a camada superficial do vaso secar levemente antes de regar novamente.'
      ],
      protocoloBioflow: {
        bioStart: '20 ml / 1L de água na germinação/mudas (500 - 700 µS/cm).',
        bioGreen: '30 a 40 ml / 1L de água no vegetativo (1000 - 1200 µS/cm).',
        bioPotassium: '40 a 50 ml / 1L de água nos botões florais e floração plena (1600 - 2000 µS/cm).',
        bioEM1: '10 ml / 1L de água semanalmente para acelerar a quebra da matéria orgânica.',
        bioMelacoOuEmendas: 'Misture 20% a 30% de Bio-Humus na montagem inicial do vaso.'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.5 (Veg & Flora)',
        frequenciaRega: 'A cada 2 a 3 dias',
        dosagemVeg: '30-40ml Bio-Green (1000-1200 µS/cm)',
        dosagemFlora: '40-50ml Bio-Bloom (1600-2000 µS/cm)',
        dificuldade: 'Iniciante / Intermediário'
      },
      dicaMestre: 'A combinação de BioMix + 30% de Bio-Humus com fertirrigação periódica das bombonas proporciona plantas robustas e flores altamente resinosas com risco zero de sobrecarga mineral.'
    }
  },
  {
    id: 'super-solo-bioflow',
    categoria: 'super-soil',
    categoriaLabel: 'Super Solo Completo — Solo Vivo',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Vivo BIOFLOW: Bio-Humus, Bio-Aves, Bio-Mamona, Algas & Leonardita',
    resumo: 'Solo orgânico vivo completo. NA VEGETAÇÃO exige MENOS adubação líquida (solo pré-nutrido); NA FLORAÇÃO exige a MESMA DOSE do solo rico para floração abundante.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo Vivo BIOFLOW é preparado misturando a base fofa do BioMix com emendas orgânicas maturadas de liberação lenta: Bio-Humus puro, Bio-Aves (esterco de aves curtido), Bio-Mamona (torta vegetal) e Leonardita + Farinha de Algas (Solo Rico).',
      composicaoExata: 'Base: 60% BioMix + 20% Bio-Humus + 10% Bio-Aves + 5% Bio-Mamona + 5% Farinha de Algas e Leonardita.',
      mecanicaSolo: 'REGRA DE MANEJO NUTRICIONAL:\n• NA VEGETAÇÃO: Vai MENOS fertilizante líquido das bombonas (300 a 600 µS/cm), pois o solo já contém carga pesada de Nitrogênio da mamona/esterco. Rega-se focando no Bio-EM1 (10ml/L) + Bio-Melaço (5ml/L).\n• NA FLORAÇÃO: Vai IGUAL ao Solo Rico em Húmus (1600 a 2000 µS/cm com Bio-Bloom / Bio-Potassium), pois o consumo de Fósforo, Potássio e açúcares dispara no pico floral.',
      pontosFortes: [
        'Na vegetação: exige pouquíssimo fertilizante líquido, economizando insumos.',
        'Na floração: responde com peso e densidade espetaculares quando suplementado com Bio-Bloom líquido.',
        'Sabor e aroma incomparáveis de agricultura orgânica viva.',
        'Efeito protetor da torta de mamona e da farinha de algas contra estresse térmico e pragas.'
      ],
      pontosAtencao: [
        'Usar obrigatoriamente água sem cloro para preservar os microrganismos benéficos.',
        'Não carregar no fertilizante de vegetação líquida para evitar excesso de nitrogênio.'
      ],
      protocoloBioflow: {
        bioStart: '20 ml / 1L nos transplantes para ancoragem sem choque de raiz.',
        bioGreen: 'DOSAGEM REDUZIDA NA VEG: Usar apenas de 0 a 10 ml/L se a planta pedir (300 - 600 µS/cm).',
        bioPotassium: 'DOSE CHEIA NA FLORA: 40 a 50 ml / 1L a partir da 5ª semana (1600 - 2000 µS/cm).',
        bioEM1: '10 ml / 1L a cada 7 a 10 dias para quebrar a matéria orgânica do solo.',
        bioMelacoOuEmendas: 'Bio-Melaço (5 a 10 ml / 1L) em todas as regas microbiológicas.'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água desclorada regulada)',
        frequenciaRega: 'Regas suaves mantendo a umidade constante',
        dosagemVeg: 'MENOS: Bio-EM1 (10ml) + Melaço (5ml) [300-600 µS/cm]',
        dosagemFlora: 'IGUAL: Bio-Bloom (40-50ml/L) [1600-2000 µS/cm]',
        dificuldade: 'Avançado na montagem / Muito fácil na vegetação'
      },
      dicaMestre: 'Lembre-se do segredo do Super Solo: não force fertilizante de vegetação enquanto as folhas estiverem verde-escuras. Quando começar a floração, entre com o Bio-Bloom + Bio-Melaço no mesmo ritmo do solo rico!'
    }
  },
  {
    id: 'guia-condicionadores-individuais',
    categoria: 'condicionadores',
    categoriaLabel: 'Guia de Insumos & Bioestimulantes',
    badgeCor: { bg: 'rgba(168, 85, 247, 0.15)', text: '#c084fc', border: 'rgba(168, 85, 247, 0.3)' },
    titulo: 'Ciência das Emendas Orgânicas: Leonardita, Algas, EM-1 & Melaço',
    resumo: 'Entenda como os ácidos húmicos, fúlvicos, extrato de algas e microrganismos eficazes multiplicam a assimilação de nutrientes.',
    tempoLeitura: '6 min de leitura',
    conteudo: {
      oQueE: 'Para cultivadores que buscam alta performance, a BIOFLOW integra os insumos mais nobres da biotecnologia agrícola em suas bombonas e preparos de solo.',
      composicaoExata: 'Leonardita Australiana (17,6% Ácidos Húmicos / 1,2% Fúlvicos), Farinha de Algas Marinhas (Ascophyllum nodosum), Inoculante EM-1 e Melaço de Cana-de-Açúcar.',
      mecanicaSolo: 'A Leonardita e as Algas elevam a Capacidade de Troca Catiônica (CTC) do solo, desbloqueando Fósforo, Cálcio e Magnésio preso. O EM-1 fermenta esses insumos baixando o pH para 3,5-4,0 e quelando os minerais.',
      pontosFortes: [
        'Leonardita + Algas (Solo Rico): Estimula raízes profundas e retenção de água.',
        'EM-1 Ativado: Elimina patógenos causadores de dumping-off e acelera a compostagem.',
        'Bio-Melaço: Fonte pura de carbono, potássio e energia para a colônia de bactérias láticas.',
        'Casca de Arroz Carbonizada: Fornece sílica vegetal para caules grossos e resistência ao calor.'
      ],
      pontosAtencao: [
        'Mantenha as bombonas de biofertilizantes protegidas do sol direto e com o Air Lock instalado.'
      ],
      protocoloBioflow: {
        bioStart: 'Base de Leonardita, Algas e Fósforo (Super Simples quelado) [600-800 µS/cm].',
        bioGreen: 'Base de Húmus, Mamona, Esterco de Aves e Sal de Epsom [1000-1400 µS/cm].',
        bioPotassium: 'Base de Potássio Biológico, MKP, Cinza de Madeira e Babosa [1600-2200 µS/cm].',
        bioEM1: 'Ativador microbiológico concentrado [10ml/L].',
        bioMelacoOuEmendas: 'Alimento energético e carbono solúvel [5 a 10ml/L].'
      },
      tabelaParametros: {
        phIdeal: '5.8 a 6.8',
        frequenciaRega: 'Conforme retenção do meio',
        dosagemVeg: 'Ativação microbiológica contínua',
        dosagemFlora: 'Ativação e preenchimento floral',
        dificuldade: 'Mestre do Cultivo Organomineral'
      },
      dicaMestre: 'Sempre que utilizar fertilizantes minerais ou sais nas bombonas, a presença do EM-1 + Melaço converte os sais em formas organominerais queladas, impedindo a salinização do solo e garantindo absorção limpa.'
    }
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
            Aprenda a escolher e manejar o substrato ideal para o seu cultivo: do <strong>Substrato Hidroponia Fibra de coco e perlita (100% Inerte)</strong> ao <strong>BioMix (Rico em Húmus)</strong> e ao <strong>Super Solo Vivo</strong>, com metas calibradas de condutividade em <strong>µS/cm</strong>.
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Artigos' },
            { id: 'inerte', label: 'Inerte (Substrato Hidroponia Fibra de coco e perlita 50/50)' },
            { id: 'semi-inerte', label: 'Técnico (BioMix + Húmus)' },
            { id: 'super-soil', label: 'Super Solo Vivo (Solo Vivo)' },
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
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>1. Substrato Inerte (Substrato Hidroponia Fibra de coco e perlita)</td>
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
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>3. Super Solo Vivo (Solo Vivo)</td>
                <td style={{ padding: '12px 8px' }}>BioMix + Húmus + Aves + Mamona + Algas</td>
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
                    <strong style={{ color: '#facc15' }}>Bio-Bloom® / Flora (Floração & Frutificação):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioPotassium}</span>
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
