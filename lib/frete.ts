// lib/frete.ts

export const FRETE_GRATIS_MINIMO_SP = 52.0;
export const FRETE_GRATIS_MINIMO_BRASIL = 129.0;
export const FRETE_SUBSIDIO_TETO_SP = 25.0;
export const FRETE_SUBSIDIO_TETO_BRASIL = 25.0;

// Mantido por retrocompatibilidade (usa o piso nacional quando UF não é informada)
export const FRETE_GRATIS_MINIMO = FRETE_GRATIS_MINIMO_BRASIL;

export function normalizarUf(uf?: string | null): string {
  return String(uf || '')
    .trim()
    .toUpperCase()
    .slice(0, 2);
}

export function getPisoFreteGratis(uf?: string | null): number {
  return normalizarUf(uf) === 'SP'
    ? FRETE_GRATIS_MINIMO_SP
    : FRETE_GRATIS_MINIMO_BRASIL;
}

export function getTetoSubsidioFrete(uf?: string | null): number {
  return normalizarUf(uf) === 'SP'
    ? FRETE_SUBSIDIO_TETO_SP
    : FRETE_SUBSIDIO_TETO_BRASIL;
}

export function temFreteGratisPorValor(
  subtotalLiquido: number,
  uf?: string | null
): boolean {
  const valor = Number(subtotalLiquido || 0);
  if (!Number.isFinite(valor)) return false;
  return valor >= getPisoFreteGratis(uf);
}

export interface ResultadoSubsidioFrete {
  elegivel: boolean;
  ehSP: boolean;
  pisoMinimo: number;
  tetoSubsidio: number;
  valorOriginal: number;
  descontoAplicado: number;
  valorFinal: number;
  ehGratisTotal: boolean;
}

export function calcularSubsidioFrete(params: {
  subtotalLiquido: number;
  valorFreteOriginal: number;
  uf?: string | null;
  cupomFreteGratis?: boolean;
}): ResultadoSubsidioFrete {
  const ufNorm = normalizarUf(params.uf);
  const ehSP = ufNorm === 'SP';
  const pisoMinimo = getPisoFreteGratis(ufNorm);
  const tetoSubsidio = getTetoSubsidioFrete(ufNorm);
  const valorOriginal = Math.max(0, Number(params.valorFreteOriginal || 0));

  if (params.cupomFreteGratis) {
    return {
      elegivel: true,
      ehSP,
      pisoMinimo,
      tetoSubsidio: valorOriginal,
      valorOriginal,
      descontoAplicado: valorOriginal,
      valorFinal: 0,
      ehGratisTotal: true,
    };
  }

  const elegivel = temFreteGratisPorValor(params.subtotalLiquido, ufNorm);
  if (!elegivel || valorOriginal <= 0) {
    return {
      elegivel,
      ehSP,
      pisoMinimo,
      tetoSubsidio,
      valorOriginal,
      descontoAplicado: 0,
      valorFinal: valorOriginal,
      ehGratisTotal: elegivel && valorOriginal === 0,
    };
  }

  const descontoAplicado = Number(Math.min(valorOriginal, tetoSubsidio).toFixed(2));
  const valorFinal = Math.max(0, Number((valorOriginal - descontoAplicado).toFixed(2)));

  return {
    elegivel: true,
    ehSP,
    pisoMinimo,
    tetoSubsidio,
    valorOriginal,
    descontoAplicado,
    valorFinal,
    ehGratisTotal: valorFinal === 0,
  };
}
