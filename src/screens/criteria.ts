import type { Criterion, Weights } from "@/lib/finance";

export const CRITERIA: Readonly<Record<Criterion, string>> = {
  dolor: "Intensidad del dolor",
  acceso: "Acceso a cliente",
  diferenciacion: "Diferenciación",
  tiempoPiloto: "Rapidez a piloto",
  riesgoRegulatorio: "Riesgo regulatorio (alto = peor)",
  margen: "Margen potencial",
  costeDesarrollo: "Coste de desarrollo (alto = peor)",
  sinergia: "Sinergia BitInvestment–Kiilonova–Pay Mex",
};

export const DEFAULT_WEIGHTS: Weights = {
  dolor: 3,
  acceso: 3,
  diferenciacion: 3,
  tiempoPiloto: 3,
  riesgoRegulatorio: 3,
  margen: 3,
  costeDesarrollo: 3,
  sinergia: 3,
};
