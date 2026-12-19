// lib/promocoes.ts
export const CUPOM_BRINDE = 'PRESENTEORGANICO20';

export type UnidadeMedida = 'L' | 'KG';

export interface BrindeProgressivo {
  productId: string;
  nomeBase: string;
  unidade: UnidadeMedida;
  totalComprado: number;
  brindeQuantidade: number;
  faltaParaProximo: number;
  image: string;
}

export interface ResultadoBrindes {
  brindes: BrindeProgressivo[];
  grupos: BrindeProgressivo[];
}

export function parseMedidaItem(sizeText?: string): { unidade: UnidadeMedida; quantidade: number } | null {
  if (!sizeText) return null;
  const normalized = String(sizeText).trim().toLowerCase().replace(',', '.');

  // Mililitros (ex: 500ml, 250 ml) -> converte para L
  const matchMl = normalized.match(/(\d+(?:\.\d+)?)\s*ml\b/);
  if (matchMl) {
    const val = parseFloat(matchMl[1]);
    return Number.isFinite(val) && val > 0 ? { unidade: 'L', quantidade: val / 1000 } : null;
  }

  // Litros (ex: 5L, 10L, 20L, 1L, 10 litros)
  const matchL = normalized.match(/(\d+(?:\.\d+)?)\s*(?:l|lt|lts|litro|litros)\b/);
  if (matchL) {
    const val = parseFloat(matchL[1]);
    return Number.isFinite(val) && val > 0 ? { unidade: 'L', quantidade: val } : null;
  }

  // Quilogramas (ex: 5KG, 10KG, 20KG, 2kg)
  const matchKg = normalized.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilo|kilos|quilo|quilos)\b/);
  if (matchKg) {
    const val = parseFloat(matchKg[1]);
    return Number.isFinite(val) && val > 0 ? { unidade: 'KG', quantidade: val } : null;
  }

  // Gramas (ex: 500g, 250g) -> converte para KG
  const matchG = normalized.match(/(\d+(?:\.\d+)?)\s*(?:g|gr|grama|gramas)\b/);
  if (matchG) {
    const val = parseFloat(matchG[1]);
    return Number.isFinite(val) && val > 0 ? { unidade: 'KG', quantidade: val / 1000 } : null;
  }

  return null;
}

export function calcularBrindesProgressivos(items: any[]): ResultadoBrindes {
  const map = new Map<
    string,
    {
      productId: string;
      nomeBase: string;
      unidade: UnidadeMedida;
      totalComprado: number;
      image: string;
    }
  >();

  for (const item of items || []) {
    const idStr = String(item?.id || '');
    if (idStr.startsWith('brinde-')) continue;

    const sizeText = String(item?.variacao || item?.size || '');
    const parsed = parseMedidaItem(sizeText);
    if (!parsed) continue;

    const qty = Math.max(1, Number(item?.quantity || 1));
    const nomeBase = String(item?.nome || item?.name || 'Produto BIOFLOW').trim();
    const rawProdId = String(item?.productId || item?.produtoId || '').trim();
    const chaveProduto = rawProdId || nomeBase.toLowerCase();
    const groupKey = `${chaveProduto}__${parsed.unidade}`;

    const image = String(item?.imagem || item?.image || item?.picture_url || '/products/substrato.jpg');

    const existente = map.get(groupKey);
    if (existente) {
      existente.totalComprado = Number((existente.totalComprado + parsed.quantidade * qty).toFixed(4));
    } else {
      map.set(groupKey, {
        productId: chaveProduto,
        nomeBase,
        unidade: parsed.unidade,
        totalComprado: Number((parsed.quantidade * qty).toFixed(4)),
        image,
      });
    }
  }

  const grupos: BrindeProgressivo[] = [];
  const brindes: BrindeProgressivo[] = [];

  for (const entry of map.values()) {
    const blocos = Math.floor((entry.totalComprado + 1e-9) / 20);
    const brindeQuantidade = blocos * 5;
    const resto = Number((entry.totalComprado % 20).toFixed(2));
    const faltaParaProximo = resto === 0 ? 20 : Number((20 - resto).toFixed(2));

    const registro: BrindeProgressivo = {
      productId: entry.productId,
      nomeBase: entry.nomeBase,
      unidade: entry.unidade,
      totalComprado: Number(entry.totalComprado.toFixed(2)),
      brindeQuantidade,
      faltaParaProximo,
      image: entry.image,
    };

    grupos.push(registro);
    if (brindeQuantidade > 0) {
      brindes.push(registro);
    }
  }

  return { brindes, grupos };
}

// Compatibilidade legada (caso algum componente antigo ainda importe)
export const BRINDES_OPCOES = [
  {
    id: 'brinde-substrato-rico',
    nomeBase: 'Substrato Rico BIOFLOW',
    descricao: 'Brinde proporcional do mesmo produto comprado a cada 20L ou 20kg',
  },
];

export function litrosTotais(items: any[]): number {
  const { grupos } = calcularBrindesProgressivos(items);
  return grupos.reduce((acc, g) => acc + g.totalComprado, 0);
}

export function litrosDeBrinde(total: number): number {
  return Math.floor((total + 1e-9) / 20) * 5;
}
