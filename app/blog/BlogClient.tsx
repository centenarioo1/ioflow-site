// app/blog/BlogClient.tsx
'use client';

import React, { useState } from 'react';
import { 
  Sprout, 
  Layers, 
  FlaskConical, 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  BookOpen, 
  Activity, 
  AlertTriangle,
  Microscope,
  Cpu,
  ShieldCheck
} from 'lucide-react';
import WhatsAppButton from '@/components/WhatsAppButton';

interface ArtigoSubstrato {
  id: string;
  categoria: 'inerte' | 'rico' | 'super-soil' | 'condicionadores';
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
      ecVeg: string;
      ecFlora: string;
      dificuldade: string;
    };
    dicaMestre: string;
  };
}

const artigosData: ArtigoSubstrato[] = [
  {
    id: 'fibra-coco-perlita',
    categoria: 'inerte',
    categoriaLabel: '50% Fibra de Coco + 50% Perlita (Inerte)',
    badgeCor: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    titulo: 'Fibra de Coco e Perlita (50/50): Hidroponia Passiva & Alta Aeração Radicular',
    resumo: 'Substrato 100% inerte, leve, lavado e com pH estabilizado (5,8 – 6,2). Exige fertirrigação contínua com a linha de 3 bombonas BIOFLOW®.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'O substrato Fibra de Coco e Perlita BIOFLOW® é formulado estritamente com 50% de Bio-Fibra (fibra de coco granulada lavada e dessalinizada) e 50% de Bio-Perlita (rocha vulcânica expandida de alta granulometria). Meio inerte, estéril e livre de patógenos.',
      composicaoExata: '50% Fibra de Coco Granulada Lavada (CE residual < 200 µS/cm) + 50% Perlita Expandida Grossa Mineral.',
      mecanicaSolo: 'Não possui reserva nutricional própria. A solução organomineral banha as raízes entregando oxigenação máxima e absorção imediata. A perlita impede compactação e garante drenagem ultrarrápida.',
      pontosFortes: [
        'Enraizamento e ancoragem acelerados para clones, germinação e mudas.',
        'Desenvolvimento vegetativo de alta velocidade com resposta imediata à fertirrigação.',
        'Total facilidade para lavagem de sais (flush) e controle fino da condutividade elétrica.',
        'Zero risco de encharcamento ou asfixia radicular.'
      ],
      pontosAtencao: [
        'A planta depende 100% da fertirrigação organomineral em todas as regas.',
        'Exige monitoramento periódico do pH e da condutividade elétrica (µS/cm).'
      ],
      protocoloBioflow: {
        bioStart: 'Fase Inicial / Mudas: 1,0 a 2,0 ml/L de água. Garante enraizamento rápido e vigor sem estresse hídrico.',
        bioGreen: 'Fase Vegetativa: 2,0 a 3,5 ml/L de água. Promove expansão foliar, caules espessos e acúmulo de biomassa.',
        bioPotassium: 'Fase de Floração: 3,0 a 4,0 ml/L de água. Proporciona densidade floral, aumento de terpenos e engorda dos frutos.'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.2 (Veg) | 6.0 – 6.5 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias (quando o vaso estiver leve)',
        dosagemVeg: 'Bio-Green (2,0 a 3,5 ml/L) + Bio-Start (1,0 ml/L)',
        dosagemFlora: 'Bio-Potassium (3,0 a 4,0 ml/L) + Bio-Green (1,0 ml/L)',
        ecVeg: '1.000 a 1.400 µS/cm',
        ecFlora: '1.600 a 2.200 µS/cm',
        dificuldade: 'Intermediário / Avançado'
      },
      dicaMestre: 'No substrato inerte Fibra de Coco e Perlita, alterne a rega mantendo uma leve drenagem inferior (10% a 20% do volume aplicado) para renovar o oxigênio e evitar acúmulo de sais minerais nas raízes.'
    }
  },
  {
    id: 'substrato-rico',
    categoria: 'rico',
    categoriaLabel: 'Substrato Rico em Húmus (BioMix 40/30/10/20)',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'Substrato Rico BIOFLOW®: Húmus de Minhoca Puro, Turfa, Perlita e Casca de Arroz Carbonizada',
    resumo: 'Equilíbrio perfeito entre aeração e carga orgânica bioativa. 40% Turfa/Fibra + 30% Perlita + 10% Casca de Arroz Carbonizada + 20% Húmus Puro.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O Substrato Rico BIOFLOW® une a estrutura aerada do BioMix com 20% de Bio-Húmus de Minhoca 100% puríssimo. Proporciona retenção hídrica ideal com silício orgânico e ácidos húmicos/fúlvicos nativos.',
      composicaoExata: '40% Turfa/Fibra de Coco + 30% Perlita Expandida + 10% Casca de Arroz Carbonizada (SiO2) + 20% Húmus de Minhoca Puro.',
      mecanicaSolo: 'O vermicomposto abastece as raízes com carga orgânica bioativa nas primeiras semanas, enquanto a casca de arroz carbonizada e a perlita garantem aeração, resistência celular e porosidade constante.',
      pontosFortes: [
        'Excelente capacidade de retenção hídrica com aeração livre de compactação.',
        'Presença de silício e ácidos fúlvicos que fortalecem a imunidade da planta.',
        'Ambiente fértil que responde com vigor imediato à fertirrigação organomineral.',
        'Ideal para vasos de hortaliças, frutíferas e cultivos de alto rendimento.'
      ],
      pontosAtencao: [
        'Alterne as regas entre solução nutritiva e água pura desclorada para manter a vida do solo equilibrada.'
      ],
      protocoloBioflow: {
        bioStart: 'Início / Transplante: 1,0 a 2,0 ml/L. Estimula a colonização do vaso e arranque vigoroso.',
        bioGreen: 'Fase Vegetativa: 2,0 a 3,0 ml/L. Fornece o nitrogênio e magnésio necessários para folhas verdes e galhos firmes.',
        bioPotassium: 'Fase de Floração: 3,0 a 4,0 ml/L. Garante a carga de potássio, fósforo e fito-hormônios para floração exuberante.'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.4 (Veg) | 6.2 – 6.6 (Flora)',
        frequenciaRega: 'Intercalada: 1x Fertirrigação, 1x Água Pura (a cada 2 a 3 dias)',
        dosagemVeg: 'Bio-Green (2,0 a 3,0 ml/L)',
        dosagemFlora: 'Bio-Potassium (3,0 a 4,0 ml/L)',
        ecVeg: '1.000 a 1.200 µS/cm',
        ecFlora: '1.600 a 2.000 µS/cm',
        dificuldade: 'Iniciante / Intermediário (Muito Tolerante)'
      },
      dicaMestre: 'O Substrato Rico é o solo mais equilibrado da linha BIOFLOW®. A presença do Húmus de Minhoca amortece flutuações de pH e potencializa os nutrientes das 3 bombonas organominerais.'
    }
  },
  {
    id: 'super-solo',
    categoria: 'super-soil',
    categoriaLabel: 'Super Solo Completo (Living Soil Organico)',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Completo BIOFLOW®: Húmus, Esterco Avícola, Torta de Mamona e Biochar',
    resumo: 'Solo Vivo 100% adubado com emendas orgânicas maturadas de liberação lenta. Exige MENOS fertirrigação na vegetação e fertirrigação ativa na floração.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo BIOFLOW® é o ecossistema vivo definitivo. Combina a base aerada de BioMix e Fibra de Coco com Húmus de Minhoca, Esterco Avícola Compostado, Torta Vegetal de Mamona e Biochar (Carvão Ativado).',
      composicaoExata: 'Base BioMix + Húmus de Minhoca Puro + Esterco de Galinha Compostado (Bio-Aves) + Torta Vegetal de Mamona + Biochar / Bokashi.',
      mecanicaSolo: 'As emendas orgânicas alimentam a microbiota que mineraliza continuamente o N-P-K e micronutrientes no solo. Na fase vegetativa, o solo supre quase toda a demanda, exigindo apenas suplementação leve.',
      pontosFortes: [
        'Manejo simplificado na vegetação: a maior parte da fase vegetativa pode ser regada com água desclorada.',
        'Explosão de terpenos, aromas puros e sabores intensos de cultivo 100% biológico.',
        'Proteção biológica natural contra patógenos do solo e nematoides.',
        'Solo vivo reutilizável por múltiplos ciclos com adubação de cobertura.'
      ],
      pontosAtencao: [
        'Sempre utilize água limpa e desclorada (o cloro da água de torneira destrói a microvida do solo).',
        'Na floração, a demanda por Fósforo e Potássio aumenta muito; aplique Bio-Potassium normalmente.'
      ],
      protocoloBioflow: {
        bioStart: 'No transplante: 1,0 a 2,0 ml/L para ancoragem imediata das raízes no super solo.',
        bioGreen: 'Fase Vegetativa: Dose reduzida (1,0 a 1,5 ml/L) apenas se a planta apresentar alta exigência nutricional.',
        bioPotassium: 'Fase de Floração: 3,0 a 4,0 ml/L em fertirrigação regular para sustentar a engorda e densidade dos frutos/flores.'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água Regulada)',
        frequenciaRega: 'Regas lentas mantendo o solo levemente úmido',
        dosagemVeg: 'Suplementação leve com Bio-Start / Bio-Green se necessário',
        dosagemFlora: 'Bio-Potassium (3,0 a 4,0 ml/L) no pico de floração',
        ecVeg: '300 a 600 µS/cm (Fertirrigação Suave)',
        ecFlora: '1.600 a 2.000 µS/cm (Fertirrigação Ativa)',
        dificuldade: 'Prático para Regas / Excelente Rendimento'
      },
      dicaMestre: 'No Super Solo Completo, a vegetação corre com tranquilidade graças à reserva do solo. Na entrada da 3ª e 4ª semana de floração, entre firme com o Bio-Potassium® para garantir botões densos e pesados!'
    }
  },
  {
    id: 'linha-3-bombonas',
    categoria: 'condicionadores',
    categoriaLabel: 'Nutrição Organomineral BIOFLOW®',
    badgeCor: { bg: 'rgba(168, 85, 247, 0.15)', text: '#c084fc', border: 'rgba(168, 85, 247, 0.3)' },
    titulo: 'As 3 Bombonas BIOFLOW®: Bio-Start, Bio-Green e Bio-Potassium',
    resumo: 'A tecnologia de nutrição biológica de alta performance desenvolvida para cobrir 100% das necessidades do seu cultivo.',
    tempoLeitura: '6 min de leitura',
    conteudo: {
      oQueE: 'A linha de fertilizantes líquidos BIOFLOW® foi formulada a partir do processo de fermentação biológica e quelatação de minerais nobres, dividida em 3 soluções complementares para cada fase da planta.',
      composicaoExata: 'Bio-Start® (Enraizamento & Arranque) + Bio-Green® (Vegetativo & Biomassa) + Bio-Potassium® (Floração & Engorda).',
      mecanicaSolo: 'Os nutrientes são apresentados em forma íon-quelatada organomineral, com absorção radicular imediata sem alterar drasticamente a salinidade do meio.',
      pontosFortes: [
        'Bio-Start®: Estimula enraizamento rápido, inicia o perfilhamento e protege contra estresse de transplante.',
        'Bio-Green®: Aporta Nitrogênio vegetal, Magnésio e Enxofre para fotossíntese máxima e galhos robustos.',
        'Bio-Potassium®: Fornece Potássio, Fósforo solúvel e fito-hormônios para floração densa e aromática.',
        'Compatíveis com cultivo em Fibra de Coco, Substrato Rico e Super Solo.'
      ],
      pontosAtencao: [
        'Armazene as bombonas em local fresco, ao abrigo da luz solar direta.',
        'Agite bem o frasco antes de diluir na água de rega.'
      ],
      protocoloBioflow: {
        bioStart: 'Dosagem padrão: 1,0 a 2,0 ml/L de água nas primeiras 2 a 3 semanas do cultivo.',
        bioGreen: 'Dosagem padrão: 2,0 a 3,5 ml/L de água durante todo o período de crescimento vegetativo.',
        bioPotassium: 'Dosagem padrão: 3,0 a 4,0 ml/L de água desde o surgimento dos pré-flores até o flush final.'
      },
      tabelaParametros: {
        phIdeal: '5.8 a 6.5',
        frequenciaRega: 'Conforme a recomendação do tipo de substrato utilizado',
        dosagemVeg: 'Bio-Green (2,0 a 3,5 ml/L) + Bio-Start (1,0 ml/L)',
        dosagemFlora: 'Bio-Potassium (3,0 a 4,0 ml/L)',
        ecVeg: '800 a 1.400 µS/cm',
        ecFlora: '1.600 a 2.200 µS/cm',
        dificuldade: 'Simples, Prático e Eficiente'
      },
      dicaMestre: 'Combine sempre o Bio-Start nas duas primeiras semanas após qualquer transplante. O sistema radicular responderá dobrando de volume antes da entrada na fase vegetativa plena!'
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
    <div style={{ background: '#071007', color: '#f1f5f9', minHeight: '100vh', paddingTop: 100, paddingBottom: 100, fontFamily: "'Inter', sans-serif" }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 20px' }}>
        
        {/* Header do Blog */}
        <div style={{ textAlign: 'center', marginBottom: 46 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 30, background: 'rgba(212, 168, 67, 0.1)', border: '1px solid rgba(212, 168, 67, 0.3)', marginBottom: 16 }}>
            <BookOpen size={16} color="#d4a843" />
            <span style={{ color: '#d4a843', fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Enciclopédia & Guia Oficial BIOFLOW®
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.8vw, 46px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15 }}>
            Solos, Substratos & Nutrição Organomineral
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 740, margin: '14px auto 0', lineHeight: 1.6 }}>
            Consulte a composição técnica, propriedades físicas e tabela de fertirrigação para os 3 solos da BIOFLOW®: <strong>Fibra de Coco e Perlita</strong>, <strong>Substrato Rico</strong> e <strong>Super Solo Completo</strong>, integrados às 3 bombonas organominerais (<strong>Bio-Start®</strong>, <strong>Bio-Green®</strong> e <strong>Bio-Potassium®</strong>).
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Artigos' },
            { id: 'inerte', label: 'Fibra de Coco e Perlita (50/50)' },
            { id: 'rico', label: 'Substrato Rico em Húmus' },
            { id: 'super-soil', label: 'Super Solo Completo' },
            { id: 'condicionadores', label: 'Linha das 3 Bombonas' },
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

        {/* Tabela Comparativa dos 3 Substratos BIOFLOW */}
        <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(212, 168, 67, 0.2)', borderRadius: 16, padding: 22, marginBottom: 44, overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Activity size={20} color="#d4a843" />
            <h3 style={{ fontSize: 15, fontWeight: 800, margin: 0, color: '#fff' }}>
              Tabela Comparativa de Manejo dos 3 Solos BIOFLOW®
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 700 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#d4a843', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Substrato</th>
                <th style={{ padding: '10px 8px' }}>Composição Real</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Vegetação</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Floração</th>
                <th style={{ padding: '10px 8px' }}>EC Alvo (µS/cm)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>Fibra de Coco e Perlita (50/50)</td>
                <td style={{ padding: '12px 8px' }}>50% Fibra de Coco + 50% Perlita Expandida</td>
                <td style={{ padding: '12px 8px' }}>Fertirrigação contínua: Bio-Green (2,0–3,5 ml/L)</td>
                <td style={{ padding: '12px 8px' }}>Fertirrigação contínua: Bio-Potassium (3,0–4,0 ml/L)</td>
                <td style={{ padding: '12px 8px', color: '#60a5fa', fontWeight: 700 }}>1.000 a 2.200 µS/cm</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#4ade80' }}>Substrato Rico em Húmus</td>
                <td style={{ padding: '12px 8px' }}>40% Turfa/Coco + 30% Perlita + 10% Casca Arroz + 20% Húmus</td>
                <td style={{ padding: '12px 8px' }}>Regas intercaladas: Bio-Green (2,0–3,0 ml/L)</td>
                <td style={{ padding: '12px 8px' }}>Regas intercaladas: Bio-Potassium (3,0–4,0 ml/L)</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 700 }}>1.000 a 2.000 µS/cm</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>Super Solo Completo</td>
                <td style={{ padding: '12px 8px' }}>BioMix + Húmus + Esterco Aves + Torta Mamona + Biochar</td>
                <td style={{ padding: '12px 8px', color: '#facc15' }}>Regas com água pura / Suplementação leve com Bio-Start (1 ml/L)</td>
                <td style={{ padding: '12px 8px', color: '#facc15' }}>Fertirrigação IGUAL ao Substrato Rico: Bio-Potassium (3,0–4,0 ml/L)</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 700 }}>300 a 2.000 µS/cm</td>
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
                    <span style={{ fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 12, background: artigo.badgeCor.bg, color: artigo.badgeCor.text, border: '1px solid ' + artigo.badgeCor.border }}>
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
                    <span>Ver ficha técnica e protocolo de aplicação</span>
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
                <Microscope size={16} /> Ficha Técnica & Protocolo BIOFLOW®
              </div>

              <h2 style={{ fontSize: 21, fontWeight: 900, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                {artigoSelecionado.titulo}
              </h2>

              {/* Informação de Composição Exata */}
              <div style={{ background: 'rgba(212, 168, 67, 0.08)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 18, fontSize: 12 }}>
                <strong style={{ color: '#facc15' }}>Fórmula / Composição Real: </strong>
                <span style={{ color: 'rgba(255,255,255,0.9)' }}>{artigoSelecionado.conteudo.composicaoExata}</span>
              </div>

              {/* Box de Parâmetros Rápidos */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, background: 'rgba(0,0,0,0.45)', padding: 12, borderRadius: 10, marginBottom: 20, border: '1px solid rgba(255,255,255,0.06)' }}>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Faixa de pH</span>
                  <strong style={{ fontSize: 13, color: '#4ade80' }}>{artigoSelecionado.conteudo.tabelaParametros.phIdeal}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>EC Vegetativo</span>
                  <strong style={{ fontSize: 12, color: '#60a5fa' }}>{artigoSelecionado.conteudo.tabelaParametros.ecVeg}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>EC Floração</span>
                  <strong style={{ fontSize: 12, color: '#facc15' }}>{artigoSelecionado.conteudo.tabelaParametros.ecFlora}</strong>
                </div>
                <div>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', display: 'block' }}>Manejo</span>
                  <strong style={{ fontSize: 12, color: '#c084fc' }}>{artigoSelecionado.conteudo.tabelaParametros.dificuldade}</strong>
                </div>
              </div>

              {/* Seções de Texto */}
              <div style={{ marginBottom: 18 }}>
                <h4 style={{ fontSize: 14, fontWeight: 800, color: '#d4a843', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Layers size={15} /> Fisiologia Vegetal & Dinâmica Radicular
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

              {/* Aplicação da Linha das 3 Bombonas BIOFLOW */}
              <div style={{ background: 'rgba(212, 168, 67, 0.05)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <h4 style={{ fontSize: 13, fontWeight: 800, color: '#facc15', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} /> Protocolo com as 3 Bombonas BIOFLOW®
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12 }}>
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
                  <strong>Dica de Mestre BIOFLOW®:</strong> {artigoSelecionado.conteudo.dicaMestre}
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
