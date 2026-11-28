// app/blog/BlogClientView.tsx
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
    resumo: 'Substrato inerte profissional lavado e com pH estabilizado (5.8 – 6.2). Aeração extrema com controle nutricional total via fertirrigação em µS/cm.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'Formulado com 50% de Fibra de Coco Granulada Lavada e Dessalinizada e 50% de Bio-Perlita Expandida Mineral. Um meio inerte, estéril e livre de patógenos com aeração radicular superior.',
      composicaoExata: '50% Fibra de Coco Granulada Lavada + 50% Bio-Perlita Expandida Grossa.',
      mecanicaSolo: 'Não retém nutrientes nativos: a planta recebe minerais e oxigênio diretamente pela solução nutritiva organomineral em todas as regas. Permite rápida resposta celular e controle total do runoff.',
      pontosFortes: [
        'Enraizamento e arranque vegetativo ultrarrápidos com resposta biológica imediata.',
        'Manejo preciso em µS/cm: 1000 a 1400 µS/cm no vegetativo e 1800 a 2200 µS/cm na floração.',
        'Fibra dessalinizada com pH estabilizado (5.8 a 6.2).',
        'Facilidade para lavagem de raízes (flush) e correção imediata da condutividade elétrica.'
      ],
      pontosAtencao: [
        'Zero reserva mineral nativa: exige fertirrigação constante em todas as regas.',
        'Requer regas frequentes (diária ou a cada 2 dias) mantendo o vaso levemente úmido.'
      ],
      protocoloBioflow: {
        bioStart: 'Mudas e enraizamento inicial: 1,0 a 2,0 ml / 1L de água (400 - 800 µS/cm). Reforço no transplante.',
        bioGreen: 'Fase vegetativa: 2,0 a 3,5 ml / 1L de água (alcançando 1000 - 1400 µS/cm) em todas as regas.',
        bioPotassium: 'Fase de floração: 3,0 a 4,5 ml / 1L de água (alcançando 1800 - 2200 µS/cm) para pico de engorda.'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias (com 10-20% de escoamento)',
        dosagemVeg: 'Bio-Green (2,0 - 3,5 ml/L) [1000-1400 µS/cm]',
        dosagemFlora: 'Bio-Potassium (3,0 - 4,5 ml/L) [1800-2200 µS/cm]',
        dificuldade: 'Intermediário / Avançado (Hidroponia Passiva)'
      },
      dicaMestre: 'Na fibra de coco e perlita, nunca regue com água pura desprovida de sais mínimos. Utilize sempre a calda ajustada com a bombona da fase correspondente para evitar choque osmótico nas raízes.'
    }
  },
  {
    id: 'substrato-rico-humus',
    categoria: 'semi-inerte',
    categoriaLabel: 'Semi-Inerte — Substrato Rico em Húmus',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'Substrato Rico (BioMix 40/30/10 + 20% Húmus Puro de Minhoca)',
    resumo: '40% Turfa/Fibra de Coco, 30% Perlita, 10% Casca de Arroz Carbonizada e 20% Húmus de Minhoca. O equilíbrio perfeito entre aeração e reserva microbiológica.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O Substrato Rico Bioflow combina a estrutura leve da turfa e perlita com a aeração e sílica da casca de arroz carbonizada e o aporte bioativo do húmus de minhoca.',
      composicaoExata: '40% Turfa / Fibra de Coco + 30% Perlita + 10% Casca de Arroz Carbonizada (SiO2) + 20% Húmus Puro de Minhoca.',
      mecanicaSolo: 'A fração de 20% de húmus atua como tampão microbiológico e reservatório orgânico, permitindo regas intercaladas (uma rega com a bombona da fase e a seguinte com água pura desclorada).',
      pontosFortes: [
        'Excelente retenção hídrica com porosidade constante sem risco de compactação.',
        'Silício orgânico da casca de arroz que fortalece hastes, caules e resistência térmica.',
        'Nutrição organomineral calibrada: 1000 - 1200 µS/cm na vegetação e 1600 - 2000 µS/cm na floração.',
        'Meio altamente tolerante e fácil de manejar em vasos de qualquer porte.'
      ],
      pontosAtencao: [
        'Respeite o ciclo de secagem parcial do vaso antes da próxima irrigação.',
        'Intercale as regas: 1 fertirrigação com a bombona BIOFLOW e 1 rega com água pura.'
      ],
      protocoloBioflow: {
        bioStart: '1,0 ml / 1L no arranque e transplantes para rápida ancoragem radicular (400 - 600 µS/cm).',
        bioGreen: '2,0 a 3,0 ml / 1L de água nas semanas de vegetação ativa (1000 - 1200 µS/cm).',
        bioPotassium: '3,0 a 4,0 ml / 1L de água a partir da formação dos botões florais (1600 - 2000 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.4 (Veg & Flora)',
        frequenciaRega: 'A cada 2 a 3 dias (intercalando fertilizante e água)',
        dosagemVeg: 'Bio-Green (2,0 - 3,0 ml/L) [1000-1200 µS/cm]',
        dosagemFlora: 'Bio-Potassium (3,0 - 4,0 ml/L) [1600-2000 µS/cm]',
        dificuldade: 'Iniciante / Intermediário (Muito tolerante)'
      },
      dicaMestre: 'No Substrato Rico, a presença de húmus reduz a necessidade de adubações diárias. Alterne entre uma rega com a bombona da fase e uma rega com água limpa para manter o substrato limpo e ativo.'
    }
  },
  {
    id: 'super-solo-bioflow',
    categoria: 'super-soil',
    categoriaLabel: 'Living Soil — Super Solo Completo',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Vivo BIOFLOW: Húmus, Esterco de Aves, Torta de Mamona & Biochar',
    resumo: 'Substrato orgânico completo enriquecido com matérias-primas nobres e minerais. Alta carga organomineral de liberação gradual.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo Vivo BIOFLOW é montado sobre a base aerada de turfa e perlita com adição de esterco avícola compostado, torta de mamona proteica, húmus puro e carvão vegetal ativado (Biochar).',
      composicaoExata: 'Base Aerada + Húmus de Minhoca + Esterco Avícola Compostado + Torta Vegetal de Mamona + Carvão Ativado / Bokashi.',
      mecanicaSolo: 'As emendas de liberação gradual fornecem nitrogênio, fósforo, cálcio e potássio orgânicos continuamente. O solo sustenta a vegetação sem necessidade de alta adubação líquida.',
      pontosFortes: [
        'Vegetação simplificada: o solo supre o nitrogênio orgânico com rega suave.',
        'Explosão de óleos essenciais, terpenos e perfil aromático rico de cultivo orgânico.',
        'Ação supressora natural contra pragas e nematoides via torta de mamona e biochar.',
        'Rico em biomassa viva que mantém a fertilidade por longos períodos.'
      ],
      pontosAtencao: [
        'VEGETAÇÃO: NÃO sobrecarregue com fertilizante líquido de crescimento.',
        'FLORAÇÃO: Exige fertirrigação ativa com Bio-Potassium para atender a demanda de engorda.'
      ],
      protocoloBioflow: {
        bioStart: '1,0 ml / 1L no transplante inicial para proteger as raízes contra estresse (300 - 600 µS/cm).',
        bioGreen: 'MENOS NA VEG: Usar apenas dose baixa (0 a 1,0 ml/L) caso a planta peça (300 - 600 µS/cm).',
        bioPotassium: 'DOSE CHEIA NA FLORA: 3,5 a 4,5 ml / 1L a partir da 4ª/5ª semana de floração (1600 - 2000 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água desclorada regulada)',
        frequenciaRega: 'Regas suaves mantendo a umidade constante do vaso',
        dosagemVeg: 'BAIXA: Bio-Start (1,0 ml/L) [300-600 µS/cm]',
        dosagemFlora: 'CHEIA: Bio-Potassium (3,5-4,5 ml/L) [1600-2000 µS/cm]',
        dificuldade: 'Prático e eficiente'
      },
      dicaMestre: 'No Super Solo Vivo, a regra é clara: na vegetação, aplique pouca adubação líquida para não escurecer demais as folhas. Na floração, o consumo de potássio dispara e você deve entrar com a bombona Bio-Potassium em dose cheia!'
    }
  }
];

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
            Manejo dos Solos & Nutrição Organomineral
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 720, margin: '14px auto 0', lineHeight: 1.6 }}>
            Aprenda o manejo técnico exato para cada um dos 3 solos da BIOFLOW: do <strong>Fibra de Coco e Perlita</strong> inerte ao <strong>Substrato Rico</strong> e <strong>Super Solo Vivo</strong>, utilizando as bombonas <strong>Bio-Start®</strong>, <strong>Bio-Green®</strong> e <strong>Bio-Potassium®</strong>.
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Solos' },
            { id: 'inerte', label: 'Inerte (Fibra de Coco & Perlita)' },
            { id: 'semi-inerte', label: 'Substrato Rico (BioMix + Húmus)' },
            { id: 'super-soil', label: 'Super Solo Vivo (Living Soil)' },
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
              Resumo Técnico do Manejo Nutricional por Tipo de Solo
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 640 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#d4a843', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Substrato BIOFLOW</th>
                <th style={{ padding: '10px 8px' }}>Composição Real</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Vegetação</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Floração</th>
                <th style={{ padding: '10px 8px' }}>EC Alvo (µS/cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>Fibra de Coco e Perlita</td>
                <td style={{ padding: '12px 8px' }}>50% Coco + 50% Perlita (Inerte)</td>
                <td style={{ padding: '12px 8px' }}>Bio-Green (2,0 - 3,5 ml/L) em todas regas</td>
                <td style={{ padding: '12px 8px' }}>Bio-Potassium (3,0 - 4,5 ml/L) em todas regas</td>
                <td style={{ padding: '12px 8px' }}>1000-1400 (Veg) | 1800-2200 (Flora)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#4ade80' }}>Substrato Rico</td>
                <td style={{ padding: '12px 8px' }}>BioMix + 20% Húmus de Minhoca</td>
                <td style={{ padding: '12px 8px' }}>Bio-Green intercalado com água limpa</td>
                <td style={{ padding: '12px 8px' }}>Bio-Potassium intercalado com água limpa</td>
                <td style={{ padding: '12px 8px' }}>1000-1200 (Veg) | 1600-2000 (Flora)</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>Super Solo Vivo</td>
                <td style={{ padding: '12px 8px' }}>BioMix + Húmus + Esterco + Mamona</td>
                <td style={{ padding: '12px 8px' }}>MENOS: Rega suave / Bio-Start (1 ml/L)</td>
                <td style={{ padding: '12px 8px' }}>IGUAL: Bio-Potassium (3,5 - 4,5 ml/L)</td>
                <td style={{ padding: '12px 8px' }}>300-600 (Veg) | 1600-2000 (Flora)</td>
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
                    <span>Ver protocolo técnico e dosagens</span>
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
                <Microscope size={16} /> Ficha Técnica & Protocolo do Solo
              </div>

              <h2 style={{ fontSize: 21, fontWeight: 900, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                {artigoSelecionado.titulo}
              </h2>

              {/* Informação de Composição Exata */}
              <div style={{ background: 'rgba(212, 168, 67, 0.08)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 18, fontSize: 12 }}>
                <strong style={{ color: '#facc15' }}>Composição Real do Solo: </strong>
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
                  <Sparkles size={15} /> Protocolo com as Bombonas BIOFLOW®
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                  <div style={{ borderLeft: '3px solid #60a5fa', paddingLeft: 10 }}>
                    <strong style={{ color: '#60a5fa' }}>Bio-Start® (Enraizamento & Arranque):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioStart}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #4ade80', paddingLeft: 10 }}>
                    <strong style={{ color: '#4ade80' }}>Bio-Green® (Vegetação & Biomassa):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioGreen}</span>
                  </div>
                  <div style={{ borderLeft: '3px solid #facc15', paddingLeft: 10 }}>
                    <strong style={{ color: '#facc15' }}>Bio-Potassium® (Floração & Engorda):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioPotassium}</span>
                  </div>
                </div>
              </div>

              {/* Dica de Mestre */}
              <div style={{ padding: 12, borderRadius: 10, background: 'rgba(0,0,0,0.5)', border: '1px dashed rgba(212, 168, 67, 0.4)', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Cpu size={16} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: '#fef08a', margin: 0, lineHeight: 1.45 }}>
                  <strong>Dica do Cultivador:</strong> {artigoSelecionado.conteudo.dicaMestre}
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
