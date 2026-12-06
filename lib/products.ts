// lib/products.ts

export interface ProductVariant {
  id: string;
  size: string;
  price: number;
  originalPrice: number;
  stock: number;
  weight: number; // em gramas
  dimensions: {
    height: number;
    width: number;
    length: number;
  };
}

export type CategoriaBase =
  | 'substratos'
  | 'condicionadores'
  | 'fertilizantes'
  | 'adubos'
  | 'minerais';

export interface ProductBase {
  id: string;
  slug: string;
  name: string;
  category: CategoriaBase;
  description: string;
  features: string[];
  images: string[];
  variants: ProductVariant[];
}

export interface Product extends ProductBase {
  nome: string;
  categoria: 'substrato' | 'nutriente' | 'emenda' | 'mineral';
  subtitulo: string;
  descricao: string;
  descricaoCurta: string;
  tags: string[];
  preco: number;
  precoOriginal: number;
  imagens: string[];
  fase: string;
  acento: string;
  estoque: number;
  emEstoque: boolean;
}

const catalogoBase: ProductBase[] = [
  // ==========================================
  // 1. SUBSTRATOS & AERAÇÃO
  // ==========================================
  {
    id: '58257070448',
    slug: 'substrato-rico-humus-perlita-fibra-coco-arroz',
    name: 'Substrato Rico Húmus-Perlita-Fibra de Coco',
    category: 'substratos',
    description: 'Substrato balanceado e aerado, rico em húmus com alta retenção de umidade e excelente drenagem para desenvolvimento radicular.',
    features: ['Composição nobre com húmus e perlita', 'Excelente capacidade de drenagem e aeração', 'Pronto para o plantio'],
    images: ['/images/products/substrato-rico.jpg'],
    variants: [
      { id: '219187113534', size: '5L', price: 17.50, originalPrice: 21.00, stock: 446, weight: 1300, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '219187113535', size: '10L', price: 29.50, originalPrice: 35.40, stock: 573, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '219187113536', size: '20L', price: 52.99, originalPrice: 64.20, stock: 573, weight: 4000, dimensions: { height: 15, width: 30, length: 50 } },
    ],
  },
  {
    id: '23299389409',
    slug: 'substrato-super-solo-completo',
    name: 'Substrato Super-Solo Completo (Solo Vivo)',
    category: 'substratos',
    description: 'Super solo completo formulado com matéria orgânica balanceada e minerais essenciais para todo o ciclo vegetal.',
    features: ['Nutrição orgânica de liberação lenta', 'Ideal para cultivo orgânico', 'Estrutura biológica viva'],
    images: ['/images/products/super-solo.jpg'],
    variants: [
      { id: '129655730543', size: '5L', price: 17.50, originalPrice: 21.00, stock: 446, weight: 1300, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '129655730544', size: '10L', price: 29.50, originalPrice: 35.40, stock: 573, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '129655730545', size: '20L', price: 53.50, originalPrice: 64.20, stock: 573, weight: 4000, dimensions: { height: 15, width: 30, length: 50 } },
    ],
  },
  {
    id: '58256436680',
    slug: 'substrato-biomix-turfa-perlita-casca-arroz',
    name: 'Substrato BioMix Turfa-Perlita-Casca de Arroz Carbonizada',
    category: 'substratos',
    description: 'Combinação clássica de turfa, perlita e casca de arroz carbonizada para aeração extrema e excelente controle de pH.',
    features: ['Leveza estrutural superior', 'Perfeita relação ar/água para as raízes', 'Ideal para vasos, ambientes internos e estufas'],
    images: ['/images/products/biomix.jpg'],
    variants: [
      { id: '238802853732', size: '10L', price: 31.99, originalPrice: 35.40, stock: 573, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '238802853733', size: '20L', price: 53.99, originalPrice: 64.20, stock: 446, weight: 4710, dimensions: { height: 20, width: 37, length: 50 } },
    ],
  },
  {
    id: '23599409706',
    slug: 'fibra-de-coco-e-perlita-hidroponia',
    name: 'Substrato Hidroponia Fibra de Coco e Perlita (50/50)',
    category: 'substratos',
    description: 'Substrato inerte de alta aeração combinando fibra de coco lavada de baixa condutividade elétrica (EC) e perlita expandida.',
    features: ['Substrato 100% inerte para controle total de fertirrigação', 'Baixa salinidade (EC baixo)', 'Excelente oxigenação radicular'],
    images: ['/images/products/fibra-perlita.jpg'],
    variants: [
      { id: '159552993387', size: '5L', price: 18.50, originalPrice: 21.00, stock: 446, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '159552993384', size: '10L', price: 29.50, originalPrice: 35.40, stock: 573, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '159552993385', size: '20L', price: 53.50, originalPrice: 64.20, stock: 573, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '58224280842',
    slug: 'plug-enraizador-la-rocha-mudas-clones',
    name: 'PLUG Enraizador Lã de Rocha para Mudas e Clones',
    category: 'substratos',
    description: 'Cubos de lã de rocha estéreis de alta retenção hídrica e oxigenação para germinação de sementes e enraizamento de clones.',
    features: ['Ideal para germinação e estaquia', 'Estéril e com excelente relação água/oxigênio', 'Fácil transplante sem estresse radicular'],
    images: ['/images/products/plug-enraizador.jpg'],
    variants: [
      { id: '238818802911', size: '20un', price: 29.90, originalPrice: 39.00, stock: 54, weight: 300, dimensions: { height: 8, width: 15, length: 20 } },
      { id: '238818802908', size: '40un', price: 49.90, originalPrice: 69.00, stock: 33, weight: 500, dimensions: { height: 10, width: 20, length: 25 } },
      { id: '238818802909', size: '60un', price: 69.90, originalPrice: 89.00, stock: 25, weight: 700, dimensions: { height: 12, width: 22, length: 28 } },
      { id: '238818802910', size: '80un', price: 86.50, originalPrice: 99.00, stock: 12, weight: 900, dimensions: { height: 14, width: 25, length: 30 } },
    ],
  },
  // ==========================================
  // 2. CONDICIONADORES DE SOLO & AERAÇÃO
  // ==========================================
  {
    id: '58221639971',
    slug: 'chips-de-coco-lavado-orquideas-folhagens',
    name: 'Chips de Coco Lavado Orquídeas e Folhagens',
    category: 'condicionadores',
    description: 'Cubos de casca de coco lavados e tratados para aeração de orquídeas, antúrios, samambaias e plantas tropicais.',
    features: ['Livre de taninos agressivos e sais', 'Alta retenção aerada', 'Durabilidade estrutural alta'],
    images: ['/images/products/chips-coco.jpg'],
    variants: [
      { id: '159796192765', size: '5L', price: 17.50, originalPrice: 21.00, stock: 446, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '159796192766', size: '10L', price: 29.50, originalPrice: 35.40, stock: 446, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '159796192767', size: '20L', price: 53.50, originalPrice: 64.20, stock: 573, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '58206260102',
    slug: 'perlita-expandida-grossa',
    name: 'Perlita Expandida Grossa',
    category: 'condicionadores',
    description: 'Mineral vulcânico expandido inerte e ultraleve. Não compacta e garante aeração permanente ao solo.',
    features: ['Inerte de pH neutro', 'Drenagem superior e aeração', 'Livre de sementes e patógenos'],
    images: ['/images/products/perlita.jpg'],
    variants: [
      { id: '199186920053', size: '5L', price: 27.50, originalPrice: 33.00, stock: 446, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '199186920054', size: '10L', price: 49.50, originalPrice: 59.40, stock: 90, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '129655658497', size: '20L', price: 92.90, originalPrice: 111.48, stock: 573, weight: 3000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '58256222893',
    slug: 'fibra-de-coco-triturada-lavada-orquideas-rosa-do-deserto',
    name: 'Fibra de Coco Triturada Lavada',
    category: 'condicionadores',
    description: 'Fibra de coco triturada lavada para remoção de taninos e sais. Ideal para rosa do deserto, orquídeas e condicionamento de solo.',
    features: ['Fibra limpa e lavada', 'pH estável', 'Alta retenção de umidade aerada'],
    images: ['/images/products/fibra-coco.jpg'],
    variants: [
      { id: '199186998969', size: '5L', price: 17.50, originalPrice: 21.00, stock: 573, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '189619365173', size: '10L', price: 29.50, originalPrice: 35.40, stock: 446, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '189619365174', size: '20L', price: 53.50, originalPrice: 64.20, stock: 573, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '22199406873',
    slug: 'casca-de-arroz-carbonizada',
    name: 'Casca de Arroz Carbonizada Aeração e Drenagem',
    category: 'condicionadores',
    description: 'Condicionador rico em silício e carbono que melhora a aeração, a drenagem e a saúde do sistema radicular.',
    features: ['Rica em silício orgânico', 'Evita compactação e excesso de umidade', 'Leve e estéril'],
    images: ['/images/products/casca-arroz.jpg'],
    variants: [
      { id: '199186987056', size: '10L', price: 16.50, originalPrice: 19.08, stock: 446, weight: 1000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '149790922409', size: '20L', price: 26.50, originalPrice: 31.80, stock: 100, weight: 2000, dimensions: { height: 15, width: 35, length: 45 } },
      { id: '189187594669', size: '50L', price: 58.50, originalPrice: 71.20, stock: 100, weight: 4000, dimensions: { height: 30, width: 40, length: 50 } },
    ],
  },
  {
    id: '58223984765',
    slug: 'casca-de-pinus-polida-orquideas-decoracao',
    name: 'Casca de Pinus Polida para Orquídeas e Vasos',
    category: 'condicionadores',
    description: 'Cascas de pinus selecionadas e polidas, ideais para cobertura de vasos, controle de umidade e cultivo de orquídeas.',
    features: ['Granulometria selecionada e polida', 'Reduz evaporação e ervas daninhas', 'Acabamento natural para vasos e jardins'],
    images: ['/images/products/casca-pinus.jpg'],
    variants: [
      { id: '179733733990', size: '5L', price: 18.50, originalPrice: 23.00, stock: 443, weight: 1200, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '179733733991', size: '10L', price: 29.90, originalPrice: 34.00, stock: 221, weight: 2400, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '179733733992', size: '20L', price: 49.90, originalPrice: 65.00, stock: 132, weight: 4500, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  // ==========================================
  // 3. ADUBOS ORGÂNICOS
  // ==========================================
  {
    id: '58222090745',
    slug: 'torta-de-mamona-adubo-organico',
    name: 'Farelo / Torta de Mamona Adubo Orgânico',
    category: 'adubos',
    description: 'Adubo orgânico farelado de alta concentração de Nitrogênio e matéria orgânica. Estimula a vida microbiana e o crescimento foliar.',
    features: ['Fonte nobre de Nitrogênio vegetal', 'Lenta liberação sem queimar', 'Melhora a estrutura do solo'],
    images: ['/images/products/torta-mamona.jpg'],
    variants: [
      { id: '228815614848', size: '5KG', price: 29.50, originalPrice: 35.40, stock: 446, weight: 5000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '228815614849', size: '10KG', price: 52.90, originalPrice: 63.49, stock: 573, weight: 10000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '228815614850', size: '20KG', price: 94.50, originalPrice: 120.60, stock: 573, weight: 20000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '58206771793',
    slug: 'humus-de-minhoca-adubo-organico',
    name: 'Húmus de Minhoca Adubo Orgânico',
    category: 'adubos',
    description: 'Húmus de minhoca pura 100% estabilizado. Fonte completa de ácidos fúlvicos, húmicos e microrganismos benéficos.',
    features: ['100% puro e sem cheiro', 'Inóculo biológico para solos e vasos', 'Seguro: não queima as raízes das plantas'],
    images: ['/images/products/humus-minhoca.jpg'],
    variants: [
      { id: '199187589658', size: '2KG', price: 12.99, originalPrice: 15.00, stock: 446, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '238802856194', size: '5KG', price: 15.99, originalPrice: 19.90, stock: 446, weight: 5000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '229439358068', size: '10KG', price: 24.99, originalPrice: 29.90, stock: 87, weight: 10000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '179414529814', size: '20KG', price: 40.99, originalPrice: 48.90, stock: 41, weight: 20000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  {
    id: '23799380532',
    slug: 'esterco-de-galinha-compostado-adubo-organico',
    name: 'Esterco de Galinha Compostado Adubo Orgânico',
    category: 'adubos',
    description: 'Adubo orgânico compostado e estabilizado de cama de frango, rico em nitrogênio, fósforo e matéria orgânica para hortas e pomares.',
    features: ['Compostado e livre de odores fortes', 'Liberação equilibrada de nutrientes', 'Ideal para hortaliças, flores e frutíferas'],
    images: ['/images/products/esterco-galinha.jpg'],
    variants: [
      { id: '238802917544', size: '5KG', price: 18.72, originalPrice: 18.72, stock: 105, weight: 5000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '139655648369', size: '10KG', price: 32.16, originalPrice: 32.16, stock: 52, weight: 10000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '238802917545', size: '20KG', price: 58.08, originalPrice: 58.08, stock: 23, weight: 20000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },
  // ==========================================
  // 4. NUTRIENTES & BIOESTIMULANTES LÍQUIDOS
  // ==========================================
  {
    id: '58206317707',
    slug: 'bio-start-fertilizante-algas-enraizador-protetor',
    name: 'Bio-Start® Fertilizante de Algas Enraizador e Protetor',
    category: 'fertilizantes',
    description: 'Extrato puro de algas marinhas (Ascophyllum nodosum) rico em fito-hormônios naturais (auxinas e citocininas) para enraizamento vigoroso.',
    features: ['Bioestimulante 100% natural de algas marinhas', 'Induz o enraizamento rápido e vigoroso', 'Aumenta a resistência contra estresses'],
    images: ['/images/products/biostart.jpg'],
    variants: [
      { id: '228801785804', size: '1L', price: 26.50, originalPrice: 30.00, stock: 35, weight: 1000, dimensions: { height: 15, width: 8, length: 8 } },
    ],
  },
  {
    id: '58256489886',
    slug: 'bio-green-fertilizante-organo-mineral-vegetacao',
    name: 'Bio-Green® Fertilizante Organo-Mineral para Vegetação',
    category: 'fertilizantes',
    description: 'Fertilizante organomineral foliar e via solo rico em Nitrogênio e aminoácidos para crescimento foliar vigoroso.',
    features: ['Rico em Nitrogênio e Aminoácidos', 'Folhagem verde intensa e forte', 'Rápida absorção foliar'],
    images: ['/images/products/biogreen.jpg'],
    variants: [
      { id: '199186722729', size: '1L', price: 26.50, originalPrice: 31.80, stock: 52, weight: 1400, dimensions: { height: 15, width: 10, length: 10 } },
    ],
  },
  {
    id: '58256489392',
    slug: 'bio-potassium-fertilizante-organo-mineral-flores-frutos',
    name: 'Bio-Potassium® Fertilizante Organo-Mineral Flores e Frutos',
    category: 'fertilizantes',
    description: 'Formulação líquida rica em Potássio solúvel e bioativadores para a fase de floração, frutificação e sabor de frutos.',
    features: ['Potássio de rápida assimilação', 'Floração abundante e frutos mais cheios', 'Realça o perfume das flores e a doçura dos frutos'],
    images: ['/images/products/biopotassium.jpg'],
    variants: [
      { id: '219619165965', size: '1L', price: 26.50, originalPrice: 31.80, stock: 549, weight: 1200, dimensions: { height: 15, width: 10, length: 10 } },
    ],
  },
  {
    id: '58206330358',
    slug: 'melaco-de-cana-adubo-organico-bioestimulante',
    name: 'Bio-Melaço de Cana 100% Natural BIOFLOW®',
    category: 'fertilizantes',
    description: 'Melaço denso de cana-de-açúcar puríssimo. Alimenta a microbiologia benéfica do solo e potencializa chás aerados de compostagem.',
    features: ['Fonte de carbono orgânico e açúcares', 'Alimenta os microrganismos do solo', '100% natural'],
    images: ['/images/products/melaco.jpg'],
    variants: [
      { id: '119872865375', size: '1L', price: 37.50, originalPrice: 45.00, stock: 446, weight: 1000, dimensions: { height: 20, width: 10, length: 10 } },
    ],
  },
  {
    id: '58256234535',
    slug: 'bio-em1-compostagem-enraizador-microorganismos',
    name: 'Bio-Inoculante Compostagem e Recuperador de Solo',
    category: 'fertilizantes',
    description: 'Inoculante biológico concentrado com micro-organismos eficientes para acelerar compostagem e recuperar solos cansados.',
    features: ['Consórcio de micro-organismos eficientes', 'Acelera decomposição e enraizamento', 'Restaura a saúde do solo'],
    images: ['/images/products/bio-em1.jpg'],
    variants: [
      { id: '239439356487', size: '1L', price: 26.50, originalPrice: 31.80, stock: 549, weight: 1000, dimensions: { height: 15, width: 8, length: 8 } },
    ],
  },
  {
    id: '23499908504',
    slug: 'ribumin-lx-condicionador-solo-enraizador-concentrado',
    name: 'Ribumin LX Condicionador de Solo e Enraizador Concentrado',
    category: 'fertilizantes',
    description: 'Condicionador de solo líquido concentrado rico em ácidos húmicos e fúlvicos para potencializar a absorção de nutrientes e raízes.',
    features: ['Alta concentração de substâncias húmicas', 'Aumenta a CTC do solo e absorção de NPK', 'Estimula o enraizamento profundo'],
    images: ['/images/products/ribumin-lx.jpg'],
    variants: [
      { id: '219629581923', size: '1L', price: 52.90, originalPrice: 80.00, stock: 64, weight: 1200, dimensions: { height: 22, width: 10, length: 10 } },
      { id: '219629581921', size: '5L', price: 162.90, originalPrice: 176.00, stock: 47, weight: 5500, dimensions: { height: 30, width: 18, length: 18 } },
    ],
  },
  // ==========================================
  // 5. INSUMOS MINERAIS
  // ==========================================
  {
    id: '58222490590',
    slug: 'calcario-calcitico-85-correcao-solo-calcio',
    name: 'Calcário Calcítico 85% (Cálcio e Correção de Solo)',
    category: 'minerais',
    description: 'Fonte natural de Cálcio de alta pureza (85% CaCO3) para correção de pH, fornecimento de cálcio ao solo e suplementação mineral.',
    features: ['Elevado teor de Cálcio disponível', 'Corrige acidez excessiva do solo', 'Alta reatividade e pureza'],
    images: ['/images/products/calcario-calcitico.jpg'],
    variants: [
      { id: '229453744940', size: '2KG', price: 16.99, originalPrice: 24.00, stock: 446, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '229453744941', size: '5KG', price: 24.99, originalPrice: 29.00, stock: 446, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '229453744942', size: '10KG', price: 32.99, originalPrice: 39.00, stock: 573, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
      { id: '229453744943', size: '20KG', price: 52.99, originalPrice: 59.00, stock: 573, weight: 20000, dimensions: { height: 18, width: 35, length: 45 } },
    ],
  },
  {
    id: '58274014080',
    slug: 'calcario-dolomitico-prnt-80-calcio-magnesio',
    name: 'Calcário Dolomítico PRNT 80% (Cálcio + Magnésio)',
    category: 'minerais',
    description: 'Corretivo de acidez do solo rico em Cálcio e Magnésio com elevado PRNT, neutralizando o alumínio tóxico e potencializando a fotossíntese.',
    features: ['Fornece Cálcio e Magnésio equilibrados', 'Elevado PRNT 80% de rápida ação', 'Neutraliza acidez e alumínio tóxico'],
    images: ['/images/products/calcario-dolomitico.jpg'],
    variants: [
      { id: '219197698349', size: '2KG', price: 16.99, originalPrice: 24.00, stock: 573, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '219197698350', size: '5KG', price: 24.99, originalPrice: 29.00, stock: 573, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '219197698347', size: '10KG', price: 32.99, originalPrice: 39.00, stock: 128, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
      { id: '219197698348', size: '20KG', price: 52.99, originalPrice: 59.00, stock: 64, weight: 20000, dimensions: { height: 18, width: 35, length: 45 } },
    ],
  },
  {
    id: '58222500632',
    slug: 'superfosfato-simples-granulado-fosforo',
    name: 'Superfosfato Simples Granulado (Fósforo + Cálcio + Enxofre)',
    category: 'minerais',
    description: 'Fertilizante mineral granulado fonte de Fósforo solúvel, Cálcio e Enxofre, essencial para enraizamento inicial, floração e frutificação.',
    features: ['Fósforo de rápida disponibilidade', 'Contém Cálcio e Enxofre na fórmula', 'Estimula floração intensa e raízes fortes'],
    images: ['/images/products/superfosfato-simples.jpg'],
    variants: [
      { id: '189196836656', size: '2KG', price: 24.50, originalPrice: 31.00, stock: 446, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '189196836657', size: '5KG', price: 39.99, originalPrice: 45.00, stock: 446, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '189196836658', size: '10KG', price: 85.50, originalPrice: 99.00, stock: 573, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
    ],
  },
  {
    id: '58223994973',
    slug: 'cloreto-de-potassio-kcl-granulado',
    name: 'Cloreto de Potássio (KCL) Granulado',
    category: 'minerais',
    description: 'Fertilizante mineral concentrado em Potássio (60% K2O) para enchimento de frutos, resistência hídrica e qualidade da colheita.',
    features: ['Alta concentração de Potássio (K2O)', 'Melhora qualidade, peso e sabor dos frutos', 'Granulometria uniforme de fácil aplicação'],
    images: ['/images/products/cloreto-potassio.jpg'],
    variants: [
      { id: '238818509728', size: '500g', price: 24.50, originalPrice: 40.00, stock: 423, weight: 500, dimensions: { height: 6, width: 15, length: 22 } },
      { id: '238818509729', size: '2KG', price: 39.90, originalPrice: 49.00, stock: 253, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '238818509730', size: '5KG', price: 64.50, originalPrice: 69.00, stock: 122, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '238818509731', size: '10KG', price: 85.50, originalPrice: 155.00, stock: 67, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
    ],
  },
  {
    id: '58224006046',
    slug: 'npk-20-05-20-granulado-fertilizante-mineral',
    name: 'NPK 20-05-20 Granulado Fertilizante Mineral',
    category: 'minerais',
    description: 'Formulação mineral balanceada rica em Nitrogênio e Potássio para crescimento vigoroso, manutenção de pomares, hortas e frutíferas.',
    features: ['Alto teor de Nitrogênio e Potássio (20-05-20)', 'Ideal para crescimento e produção contínua', 'Fácil aplicação em cobertura'],
    images: ['/images/products/npk-20-05-20.jpg'],
    variants: [
      { id: '179422290671', size: '500g', price: 24.50, originalPrice: 39.00, stock: 444, weight: 500, dimensions: { height: 6, width: 15, length: 22 } },
      { id: '179422290672', size: '2KG', price: 39.90, originalPrice: 49.00, stock: 332, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '179422290673', size: '5KG', price: 64.50, originalPrice: 69.00, stock: 573, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '179422290674', size: '10KG', price: 85.50, originalPrice: 155.00, stock: 573, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
    ],
  },
  {
    id: '58223997552',
    slug: 'npk-08-28-16-granulado-fertilizante-mineral',
    name: 'NPK 08-28-16 Granulado Fertilizante Mineral',
    category: 'minerais',
    description: 'Fertilizante mineral rico em Fósforo e Potássio, indicado para plantio, indução floral, pegamento de flores e frutificação.',
    features: ['Rico em Fósforo (28%) para floração e raízes', 'Fortalece o pegamento de flores e frutos', 'Aplicação prática em vasos e canteiros'],
    images: ['/images/products/npk-08-28-16.jpg'],
    variants: [
      { id: '129843662280', size: '500g', price: 29.90, originalPrice: 39.00, stock: 466, weight: 500, dimensions: { height: 6, width: 15, length: 22 } },
      { id: '129843662277', size: '2KG', price: 39.90, originalPrice: 49.00, stock: 446, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '129843662278', size: '5KG', price: 64.50, originalPrice: 69.00, stock: 227, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '129843662279', size: '10KG', price: 116.50, originalPrice: 155.00, stock: 121, weight: 10000, dimensions: { height: 14, width: 30, length: 40 } },
    ],
  },
];

const INFO_CATEGORIA: Record<
  CategoriaBase,
  { categoria: Product['categoria']; fase: string; acento: string }
> = {
  substratos:      { categoria: 'substrato', fase: 'Substrato',           acento: '#22c55e' },
  condicionadores: { categoria: 'substrato', fase: 'Aeração & Drenagem',  acento: '#0ea5e9' },
  fertilizantes:   { categoria: 'nutriente', fase: 'Nutrição Líquida',    acento: '#d4a843' },
  adubos:          { categoria: 'emenda',    fase: 'Adubo Orgânico',      acento: '#b45309' },
  minerais:        { categoria: 'mineral',   fase: 'Insumo Mineral',      acento: '#a855f7' },
};

function normalizar(p: ProductBase): Product {
  const info = INFO_CATEGORIA[p.category];
  const variantesOrdenadas = [...p.variants].sort((a, b) => a.price - b.price);
  const disponiveis = variantesOrdenadas.filter((v) => v.stock > 0);
  const base = disponiveis.length > 0 ? disponiveis : variantesOrdenadas;
  const maisBarata = base.reduce((menor, v) => (v.price < menor.price ? v : menor), base[0]);
  const estoque = variantesOrdenadas.reduce((acc, v) => acc + v.stock, 0);

  return {
    ...p,
    variants: variantesOrdenadas,
    nome: p.name,
    categoria: info.categoria,
    subtitulo: variantesOrdenadas.map((v) => v.size).join(' · '),
    descricao: p.description,
    descricaoCurta: p.description,
    tags: [...p.features, info.fase, p.category, p.slug.split('-').join(' ')],
    preco: maisBarata.price,
    precoOriginal: maisBarata.originalPrice,
    imagens: p.images,
    fase: info.fase,
    acento: info.acento,
    estoque,
    emEstoque: estoque > 0,
  };
}

export const products: Product[] = catalogoBase.map(normalizar);
export const produtos: Product[] = products;

export const categorias: { id: string; label: string }[] = [
  { id: 'todos',     label: 'Todos' },
  { id: 'substrato', label: 'Substratos & Aeração' },
  { id: 'nutriente', label: 'Nutrientes Líquidos' },
  { id: 'emenda',    label: 'Adubos Orgânicos' },
  { id: 'mineral',   label: 'Insumos Minerais' },
];

export function getProdutoPorId(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProdutoPorSlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export default products;
