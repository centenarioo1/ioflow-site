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
      { id: '219187113534', size: '5L', price: 17.50, originalPrice: 21.00, stock: 117, weight: 1300, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '219187113535', size: '10L', price: 29.50, originalPrice: 35.40, stock: 117, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '219187113536', size: '20L', price: 52.99, originalPrice: 64.20, stock: 117, weight: 4000, dimensions: { height: 15, width: 30, length: 50 } },
    ],
  },
  {
    id: '23299389409',
    slug: 'substrato-super-solo-completo',
    name: 'Substrato Super-Solo Completo (Living Soil)',
    category: 'substratos',
    description: 'Super solo completo formulado com matéria orgânica balanceada e minerais essenciais para todo o ciclo vegetal.',
    features: ['Nutrição orgânica de liberação lenta', 'Ideal para cultivo orgânico', 'Estrutura biológica viva'],
    images: ['/images/products/super-solo.jpg'],
    variants: [
      { id: '129655730543', size: '5L', price: 17.50, originalPrice: 21.00, stock: 107, weight: 1300, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '129655730544', size: '10L', price: 29.50, originalPrice: 35.40, stock: 117, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '129655730545', size: '20L', price: 53.50, originalPrice: 64.20, stock: 117, weight: 4000, dimensions: { height: 15, width: 30, length: 50 } },
    ],
  },
  {
    id: '58256436680',
    slug: 'substrato-biomix-turfa-perlita-casca-arroz',
    name: 'Substrato BioMix Turfa-Perlita-Casca de Arroz Carbonizada',
    category: 'substratos',
    description: 'Combinação clássica de turfa, perlita e casca de arroz carbonizada para aeração extrema e excelente controle de pH.',
    features: ['Leveza estrutural superior', 'Perfeita relação ar/água para as raízes', 'Ideal para cultivo indoor e estufas'],
    images: ['/images/products/biomix.jpg'],
    variants: [
      { id: '238802853732', size: '10L', price: 31.99, originalPrice: 35.40, stock: 117, weight: 2600, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '238802853733', size: '20L', price: 53.99, originalPrice: 64.20, stock: 55, weight: 4710, dimensions: { height: 20, width: 37, length: 50 } },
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
      { id: '159552993387', size: '5L', price: 18.50, originalPrice: 21.00, stock: 100, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '159552993384', size: '10L', price: 29.50, originalPrice: 35.40, stock: 117, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '159552993385', size: '20L', price: 53.50, originalPrice: 64.20, stock: 117, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },

  // ==========================================
  // 2. CONDICIONADORES DE SOLO & AERAÇÃO
  // ==========================================
  {
    id: '58206334194',
    slug: 'chips-de-coco-lavado-orquideas-folhagens',
    name: 'Chips de Coco Lavado Orquídeas e Folhagens',
    category: 'condicionadores',
    description: 'Cubos de casca de coco lavados e tratados para aeração de orquídeas, antúrios, samambaias e plantas tropicais.',
    features: ['Livre de taninos agressivos e sais', 'Alta retenção aerada', 'Durabilidade estrutural alta'],
    images: ['/images/products/chips-coco.jpg'],
    variants: [
      { id: '159796192765', size: '5L', price: 16.50, originalPrice: 19.90, stock: 80, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '159796192766', size: '10L', price: 27.50, originalPrice: 32.90, stock: 80, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '159796192767', size: '20L', price: 48.90, originalPrice: 58.00, stock: 80, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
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
      { id: '189619447329', size: '5L', price: 16.90, originalPrice: 19.90, stock: 100, weight: 500, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '189619447330', size: '10L', price: 28.90, originalPrice: 34.00, stock: 100, weight: 1000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '189619447331', size: '20L', price: 49.90, originalPrice: 59.90, stock: 100, weight: 2000, dimensions: { height: 15, width: 35, length: 45 } },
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
      { id: '159790972294', size: '5L', price: 15.90, originalPrice: 18.90, stock: 90, weight: 1000, dimensions: { height: 8, width: 25, length: 35 } },
      { id: '159790972295', size: '10L', price: 26.90, originalPrice: 31.90, stock: 90, weight: 2000, dimensions: { height: 12, width: 30, length: 40 } },
      { id: '159790972296', size: '20L', price: 46.90, originalPrice: 55.90, stock: 90, weight: 4000, dimensions: { height: 15, width: 35, length: 45 } },
    ],
  },

  // ==========================================
  // 3. INSUMOS ORGÂNICOS & EMENDAS
  // ==========================================
  {
    id: '23899358271',
    slug: 'torta-de-mamona-adubo-organico',
    name: 'Torta de Mamona Adubo Orgânico',
    category: 'adubos',
    description: 'Adubo orgânico farelado de alta concentração de Nitrogênio e matéria orgânica. Estimula a vida microbiana e o crescimento foliar.',
    features: ['Fonte nobre de Nitrogênio vegetal', 'Lenta liberação sem queimar', 'Melhora a estrutura do solo'],
    images: ['/images/products/torta-mamona.jpg'],
    variants: [
      { id: '219186987101', size: '2KG', price: 14.90, originalPrice: 18.00, stock: 100, weight: 2000, dimensions: { height: 8, width: 20, length: 30 } },
      { id: '229453744940', size: '5KG', price: 29.90, originalPrice: 35.90, stock: 100, weight: 5000, dimensions: { height: 10, width: 25, length: 35 } },
      { id: '189196836656', size: '10KG', price: 52.90, originalPrice: 62.00, stock: 100, weight: 10000, dimensions: { height: 15, width: 30, length: 40 } },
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
      { id: '199187589658', size: '2KG', price: 12.99, originalPrice: 15.00, stock: 100, weight: 2000, dimensions: { height: 8, width: 30, length: 20 } },
      { id: '238802856194', size: '5KG', price: 15.99, originalPrice: 19.90, stock: 100, weight: 5000, dimensions: { height: 8, width: 35, length: 25 } },
      { id: '229439358068', size: '10KG', price: 24.99, originalPrice: 29.90, stock: 100, weight: 10000, dimensions: { height: 12, width: 40, length: 30 } },
      { id: '179414529814', size: '20KG', price: 40.99, originalPrice: 48.90, stock: 100, weight: 20000, dimensions: { height: 15, width: 45, length: 35 } },
    ],
  },

  // ==========================================
  // 4. NUTRIENTES & BIOESTIMULANTES LÍQUIDOS (1L)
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
      { id: '228801785804', size: '1L', price: 10.90, originalPrice: 13.08, stock: 50, weight: 1000, dimensions: { height: 15, width: 5, length: 8 } },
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
      { id: '199186722729', size: '1L', price: 10.90, originalPrice: 13.08, stock: 50, weight: 1000, dimensions: { height: 15, width: 5, length: 8 } },
    ],
  },
  {
    id: '58256489392',
    slug: 'bio-potassium-fertilizante-organo-mineral-flores-frutos',
    name: 'Bio-Potassium® Fertilizante Organo-Mineral Flores e Frutos',
    category: 'fertilizantes',
    description: 'Formulação líquida rica em Potássio solúvel e bioativadores para a fase de floração, frutificação e sabor de frutos.',
    features: ['Potássio de rápida assimilação', 'Engorda e densidade de frutos e flores', 'Aumenta o teor de açúcares e terpenos'],
    images: ['/images/products/biopotassium.jpg'],
    variants: [
      { id: '219619165965', size: '1L', price: 10.90, originalPrice: 13.08, stock: 50, weight: 1000, dimensions: { height: 15, width: 5, length: 8 } },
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
      { id: '119872865375', size: '1L', price: 10.90, originalPrice: 13.08, stock: 50, weight: 1000, dimensions: { height: 15, width: 5, length: 8 } },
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