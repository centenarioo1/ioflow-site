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
    id: 'coco-mix-inerte',
    categoria: 'inerte',
    categoriaLabel: '100% Inerte — Fibra de Coco e Perlita (50/50)',
    badgeCor: { bg: 'rgba(59, 130, 246, 0.15)', text: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    titulo: 'Fibra de Coco e Perlita (50/50): Hidroponia Passiva & Alta Velocidade',
    resumo: 'Substrato inerte profissional lavado e com pH estabilizado. Aeração extrema com fertirrigação regular em µS/cm.',
    tempoLeitura: '7 min de leitura',
    conteudo: {
      oQueE: 'O substrato Fibra de Coco e Perlita BIOFLOW® é formulado com 50% de Bio-Fibra (fibra de coco granulada lavada e dessalinizada) e 50% de Bio-Perlita expandida mineral. Um meio inerte, estéril e de alta porosidade hídrica.',
      composicaoExata: '50% Fibra de Coco Granulada Lavada + 50% Dióxido de Silício Poroso Mineral (Bio-Perlita Expandida Grossa).',
      mecanicaSolo: 'Não possui carga nutricional prévia (CE residual < 200 µS/cm). As raízes absorvem a água, os minerais organominerais quelados e o oxigênio diretamente da solução nutritiva aplicada em cada rega.',
      pontosFortes: [
        'Enraizamento e arranque vegetativo de altíssima velocidade.',
        'Desenvolvimento contínuo via fertirrigação: 1000 a 1400 µS/cm na vegetação e 1600 a 2200 µS/cm na floração.',
        'Fibra lavada, limpa e dessalinizada com pH estabilizado (5.8 a 6.2).',
        'Facilidade para flush e lavagem de raízes.'
      ],
      pontosAtencao: [
        'Zero reserva mineral nativa: exige fertirrigação contínua das 3 bombonas BIOFLOW® em todas as regas.',
        'Manter regas regulares (diárias ou a cada 2 dias) sem deixar o vaso secar totalmente.'
      ],
      protocoloBioflow: {
        bioStart: 'Bio-Start® (EM-1 + Melaço + Húmus + Leonardita Australiana + Algas + Fósforo): 1,0 a 2,0 ml/L nas semanas 1 e 2 (400 - 800 µS/cm).',
        bioGreen: 'Bio-Green® (EM-1 + Melaço + Húmus + Torta Vegetal Proteica de Mamona + Sulfato de Magnésio/Enxofre): 2,0 a 3,5 ml/L no vegetativo (1000 - 1400 µS/cm).',
        bioPotassium: 'Bio-Potassium® (EM-1 + Melaço + MKP + Cinza de Madeira + Extrato Botânico de Babosa/Aloe Vera): 3,0 a 4,5 ml/L na floração (1600 - 2200 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '5.8 – 6.0 (Veg) | 6.0 – 6.3 (Flora)',
        frequenciaRega: 'Diária ou a cada 2 dias com fertirrigação contínua',
        dosagemVeg: 'Bio-Green 2,0 a 3,5 ml/L (1000 - 1400 µS/cm)',
        dosagemFlora: 'Bio-Potassium 3,0 a 4,5 ml/L (1600 - 2200 µS/cm)',
        dificuldade: 'Intermediário / Avançado'
      },
      dicaMestre: 'Como o substrato Fibra de Coco e Perlita é inerte, a linha das 3 Bombonas BIOFLOW® entrega a biologia (EM-1) e a nutrição perfeitamente balanceadas e queladas em cada rega.'
    }
  },
  {
    id: 'biomix-semi-inerte',
    categoria: 'semi-inerte',
    categoriaLabel: 'Substrato Técnico — Substrato Rico em Húmus',
    badgeCor: { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' },
    titulo: 'Substrato Rico (BioMix 40/30/10 + 20% Húmus Puro de Minhoca)',
    resumo: '40% Fibra de Coco, 30% Perlita, 10% Casca de Arroz Carbonizada e 20% Húmus Puro. Retenção equilibrada com aeração e carga orgânica.',
    tempoLeitura: '8 min de leitura',
    conteudo: {
      oQueE: 'O Substrato Rico BIOFLOW® é formulado para criar o equilíbrio exato entre a aeração do Coco Mix e a carga biológica do húmus de minhoca de alta pureza.',
      composicaoExata: '40% Fibra de Coco + 30% Bio-Perlita Grossa + 10% Casca de Arroz Carbonizada (SiO2) + 20% Vermicomposto Purificado de Minhoca (Húmus Puro).',
      mecanicaSolo: 'A fração de húmus garante reserva biológica inicial de nitrogênio e microrganismos. O manejo combina regas com fertirrigação e regas com água pura desclorada.',
      pontosFortes: [
        'Excelente retenção hídrica com porosidade hídrica sem risco de adensamento.',
        'Presença de sílica orgânica nativa da casca de arroz para caules fortes.',
        'Muito tolerante: 1000 - 1200 µS/cm no vegetativo e 1600 - 2000 µS/cm na floração.',
        'Excelente para cultivo interno e externo em vasos.'
      ],
      pontosAtencao: [
        'Intercalar 1 rega com fertilizante líquido e 1 rega com água pura desclorada.',
        'Manter o vaso levemente seco entre as regas para oxigenar o sistema radicular.'
      ],
      protocoloBioflow: {
        bioStart: 'Bio-Start® (EM-1 + Melaço + Leonardita + Algas + Fósforo): 1,0 ml/L nas 2 primeiras semanas (400 - 600 µS/cm).',
        bioGreen: 'Bio-Green® (EM-1 + Melaço + Torta de Mamona + Mg/S): 2,0 a 3,0 ml/L na fase de crescimento vegetativo (1000 - 1200 µS/cm).',
        bioPotassium: 'Bio-Potassium® (EM-1 + Melaço + MKP + Cinza de Madeira + Babosa): 3,0 a 4,0 ml/L a partir dos primeiros botões florais (1600 - 2000 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.0 – 6.4 (Veg & Flora)',
        frequenciaRega: 'A cada 2 a 3 dias (Intercalada: 1x Adubo, 1x Água Pura)',
        dosagemVeg: 'Bio-Green 2,0 a 3,0 ml/L (1000 - 1200 µS/cm)',
        dosagemFlora: 'Bio-Potassium 3,0 a 4,0 ml/L (1600 - 2000 µS/cm)',
        dificuldade: 'Iniciante / Intermediário'
      },
      dicaMestre: 'No Substrato Rico, a alternância de regas com água pura desclorada mobiliza o húmus e evita o acúmulo de sais nas raízes.'
    }
  },
  {
    id: 'super-solo-bioflow',
    categoria: 'super-soil',
    categoriaLabel: 'Super Solo Completo — Living Soil Orgânico',
    badgeCor: { bg: 'rgba(212, 168, 67, 0.15)', text: '#facc15', border: 'rgba(212, 168, 67, 0.3)' },
    titulo: 'Super Solo Vivo BIOFLOW: Húmus, Esterco de Aves, Torta de Mamona & Biochar',
    resumo: 'Substrato orgânico vivo enriquecido com emendas de liberação gradual e rochas moídas para nutrição biológica completa.',
    tempoLeitura: '10 min de leitura',
    conteudo: {
      oQueE: 'O Super Solo Completo BIOFLOW® combina a base aerada de turfa/coco e perlita com emendas de liberação gradual: Húmus de Minhoca, Esterco Avícola Compostado, Torta Vegetal de Mamona, Carvão Vegetal Ativado (Biochar) e Bokashi.',
      composicaoExata: 'Base Aerada + Húmus Puro + Matriz Avícola Compostada + Torta Proteica de Mamona + Biochar + Silicato de Potássio + Farinha de Osso.',
      mecanicaSolo: 'As emendas orgânicas sustentam a nutrição na fase vegetativa de forma biológica. Na floração, a fertirrigação atua suprindo o pico de absorção de potássio e fósforo.',
      pontosFortes: [
        'Manejo simplificado na vegetação: pouca necessidade de fertilização líquida concentrada.',
        'Explosão de terpenos, aromas e sabores puros de cultivo 100% biológico.',
        'Ação protetora natural da torta de mamona contra nematoides e pragas de solo.',
        'Reutilizável para novos ciclos com adubações de cobertura (Top Dressing).'
      ],
      pontosAtencao: [
        'Usar obrigatoriamente água sem cloro para não destruir os microrganismos benéficos.',
        'VEGETAÇÃO: Usar MENOS fertilizante líquido (300 - 600 µS/cm). FLORAÇÃO: Usar IGUAL ao solo rico (1600 - 2000 µS/cm).'
      ],
      protocoloBioflow: {
        bioStart: 'Bio-Start®: 1,0 ml/L nos transplantes para ancoragem sem choque de raiz.',
        bioGreen: 'MENOS NA VEGETAÇÃO: Usar apenas 0 a 1,0 ml/L de Bio-Green® se a planta pedir (300 - 600 µS/cm), pois o solo já possui nitrogênio orgânico nativo.',
        bioPotassium: 'IGUAL NA FLORAÇÃO: Usar Bio-Potassium® em dose cheia (3,5 a 4,5 ml/L) a partir da 4ª/5ª semana de floração (1600 - 2000 µS/cm).'
      },
      tabelaParametros: {
        phIdeal: '6.2 – 6.8 (Água desclorada regulada)',
        frequenciaRega: 'Regas suaves mantendo a umidade constante no vaso',
        dosagemVeg: 'MENOS: Bio-Start ou Bio-Green (0 a 1,0 ml/L) [300-600 µS/cm]',
        dosagemFlora: 'IGUAL: Bio-Potassium (3,5 a 4,5 ml/L) [1600-2000 µS/cm]',
        dificuldade: 'Prático nas Regas / Fácil'
      },
      dicaMestre: 'Lembre-se da regra de ouro do Super Solo BIOFLOW®: na vegetação vá com calma na rega fertilizada para não sobrecarregar as folhas com nitrogênio; quando entrar a floração, fertilize com o Bio-Potassium® com a mesma força do Substrato Rico!'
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
              Enciclopédia & Guia de Cultivo BIOFLOW®
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(30px, 4.8vw, 46px)', fontWeight: 900, color: '#ffffff', lineHeight: 1.15 }}>
            Manejo dos Solos & Linha de Bombonas Organominerais
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 720, margin: '14px auto 0', lineHeight: 1.6 }}>
            Guia técnico para irrigação e fertilização dos 3 solos BIOFLOW® (<strong>Fibra de Coco e Perlita</strong>, <strong>Substrato Rico</strong> e <strong>Super Solo</strong>) alimentados pela linha de fertilizantes organominerais (<strong>Bio-Start®</strong>, <strong>Bio-Green®</strong> e <strong>Bio-Potassium®</strong>).
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
          {[
            { id: 'todos', label: 'Todos os Solos' },
            { id: 'inerte', label: 'Fibra de Coco e Perlita (50/50)' },
            { id: 'semi-inerte', label: 'Substrato Rico (Húmus Mix)' },
            { id: 'super-soil', label: 'Super Solo (Living Soil)' },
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

        {/* Tabela Comparativa dos 3 Solos BIOFLOW */}
        <div style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(212, 168, 67, 0.2)', borderRadius: 16, padding: 22, marginBottom: 44, overflowX: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Activity size={20} color="#d4a843" />
            <h3 style={{ fontSize: 15, fontWeight: 800, margin: 0, color: '#fff' }}>
              Manejo Comparativo dos Solos & Linha de Bombonas BIOFLOW®
            </h3>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 640 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.12)', color: '#d4a843', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Substrato BIOFLOW</th>
                <th style={{ padding: '10px 8px' }}>Composição Real</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Vegetação (µS/cm)</th>
                <th style={{ padding: '10px 8px' }}>Manejo na Floração (µS/cm)</th>
                <th style={{ padding: '10px 8px' }}>Linha Recomendada</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#60a5fa' }}>Fibra de Coco e Perlita</td>
                <td style={{ padding: '12px 8px' }}>50% Fibra de Coco + 50% Perlita (Inerte)</td>
                <td style={{ padding: '12px 8px' }}>Continuous: 1000 - 1400 µS/cm</td>
                <td style={{ padding: '12px 8px' }}>Continuous: 1600 - 2200 µS/cm</td>
                <td style={{ padding: '12px 8px' }}>Bio-Start® / Bio-Green® / Bio-Potassium®</td>
              </tr>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#4ade80' }}>Substrato Rico</td>
                <td style={{ padding: '12px 8px' }}>40% Coco + 30% Perlita + 10% Casca Arroz + 20% Húmus</td>
                <td style={{ padding: '12px 8px' }}>Intercalada: 1000 - 1200 µS/cm</td>
                <td style={{ padding: '12px 8px' }}>Intercalada: 1600 - 2000 µS/cm</td>
                <td style={{ padding: '12px 8px' }}>Bio-Start® / Bio-Green® / Bio-Potassium®</td>
              </tr>
              <tr>
                <td style={{ padding: '12px 8px', fontWeight: 700, color: '#facc15' }}>Super Solo Completo</td>
                <td style={{ padding: '12px 8px' }}>BioMix + Húmus + Esterco Aves + Torta Mamona + Biochar</td>
                <td style={{ padding: '12px 8px', color: '#facc15', fontWeight: 700 }}>MENOS: 300 - 600 µS/cm</td>
                <td style={{ padding: '12px 8px', color: '#4ade80', fontWeight: 700 }}>IGUAL: 1600 - 2000 µS/cm</td>
                <td style={{ padding: '12px 8px' }}>Bio-Start® / Bio-Potassium® (Dose Cheia Flora)</td>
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
                    <span style={{ fontSize: 11, fontWeight: 800, padding: '3px 10px', borderRadius: 12, background: artigo.badgeCor.bg, color: artigo.badgeCor.text, border:  }}>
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
                    <span>Ver protocolo e dosagens oficiais</span>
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
                <Microscope size={16} /> Ficha Técnica & Manejo BIOFLOW®
              </div>

              <h2 style={{ fontSize: 21, fontWeight: 900, color: '#ffffff', marginBottom: 12, lineHeight: 1.25 }}>
                {artigoSelecionado.titulo}
              </h2>

              {/* Informação de Composição Exata */}
              <div style={{ background: 'rgba(212, 168, 67, 0.08)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 10, padding: '10px 14px', marginBottom: 18, fontSize: 12 }}>
                <strong style={{ color: '#facc15' }}>Composição Física do Substrato: </strong>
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
                  <Layers size={15} /> Propriedades Físicas & Dinâmica Radicular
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

              {/* Aplicação da Linha de Fertilizantes e Inoculantes BIOFLOW */}
              <div style={{ background: 'rgba(212, 168, 67, 0.05)', border: '1px solid rgba(212, 168, 67, 0.25)', borderRadius: 12, padding: 16, marginBottom: 18 }}>
                <h4 style={{ fontSize: 13, fontWeight: 800, color: '#facc15', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Sparkles size={15} /> Protocolo das 3 Bombonas BIOFLOW® para este Solo
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
                  <div style={{ borderLeft: '3px solid #60a5fa', paddingLeft: 10 }}>
                    <strong style={{ color: '#60a5fa' }}>Bio-Start® (Início & Enraizamento):</strong> <span style={{ color: 'rgba(255,255,255,0.85)' }}>{artigoSelecionado.conteudo.protocoloBioflow.bioStart}</span>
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
