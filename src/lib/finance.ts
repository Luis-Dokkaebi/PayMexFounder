// Cálculos de métricas SaaS e inversión. Todo resultado es una simulación:
// las entradas son hipotéticas y no representan ingresos reales.

export interface UnitEconomicsInput {
  readonly clients: number;
  readonly arpaMonthly: number; // ingreso mensual promedio por cliente (USD)
  readonly acquisitionSpend: number; // gasto comercial y de marketing atribuible (USD)
  readonly newClients: number;
  readonly grossMarginPct: number; // 0–100
  readonly monthlyChurnPct: number; // 0–100
}

export interface UnitEconomics {
  readonly mrr: number;
  readonly arr: number;
  readonly cac: number | null;
  readonly ltv: number | null;
  readonly ltvToCac: number | null;
  readonly paybackMonths: number | null;
}

const clampPct = (v: number): number => (Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : 0);
const safe = (v: number): number => (Number.isFinite(v) && v > 0 ? v : 0);

export const mrrToArr = (mrr: number): number => safe(mrr) * 12;
export const arrToMrr = (arr: number): number => safe(arr) / 12;

export function unitEconomics(input: UnitEconomicsInput): UnitEconomics {
  const clients = safe(input.clients);
  const arpa = safe(input.arpaMonthly);
  const gm = clampPct(input.grossMarginPct) / 100;
  const churn = clampPct(input.monthlyChurnPct) / 100;
  const newClients = safe(input.newClients);

  const mrr = clients * arpa;
  const cac = newClients > 0 ? safe(input.acquisitionSpend) / newClients : null;
  const monthlyMargin = arpa * gm;
  const ltv = churn > 0 ? monthlyMargin / churn : null;
  const ltvToCac = ltv !== null && cac !== null && cac > 0 ? ltv / cac : null;
  const paybackMonths = cac !== null && monthlyMargin > 0 ? cac / monthlyMargin : null;

  return { mrr, arr: mrrToArr(mrr), cac, ltv, ltvToCac, paybackMonths };
}

export interface RoundInput {
  readonly investment: number;
  readonly preMoney: number;
}

export interface RoundResult {
  readonly postMoney: number;
  readonly investorPct: number; // 0–100
  readonly foundersPct: number; // 0–100, antes de pool de opciones
}

export function roundMath({ investment, preMoney }: RoundInput): RoundResult {
  const inv = safe(investment);
  const pre = safe(preMoney);
  const postMoney = pre + inv;
  const investorPct = postMoney > 0 ? (inv / postMoney) * 100 : 0;
  return { postMoney, investorPct, foundersPct: 100 - investorPct };
}

export interface ScenarioInput {
  readonly startMrr: number;
  readonly monthlyGrowthPct: number;
  readonly months: number;
}

/** Proyección compuesta simple de MRR. Solo ilustrativa. */
export function projectMrr({ startMrr, monthlyGrowthPct, months }: ScenarioInput): number[] {
  const g = (Number.isFinite(monthlyGrowthPct) ? monthlyGrowthPct : 0) / 100;
  const n = Math.max(0, Math.floor(safe(months)));
  return Array.from({ length: n + 1 }, (_, i) => safe(startMrr) * Math.pow(1 + g, i));
}

export interface PilotBudgetInput {
  readonly engineers: number;
  readonly monthlyCostPerEngineer: number;
  readonly months: number;
  readonly infraMonthly: number;
  readonly contingencyPct: number;
}

export function pilotBudget(input: PilotBudgetInput): { base: number; contingency: number; total: number } {
  const base =
    safe(input.engineers) * safe(input.monthlyCostPerEngineer) * safe(input.months) +
    safe(input.infraMonthly) * safe(input.months);
  const contingency = base * (clampPct(input.contingencyPct) / 100);
  return { base, contingency, total: base + contingency };
}

export type Criterion =
  | "dolor"
  | "acceso"
  | "diferenciacion"
  | "tiempoPiloto"
  | "riesgoRegulatorio"
  | "margen"
  | "costeDesarrollo"
  | "sinergia";

/** Criterios donde un valor alto es peor (se invierte al puntuar). */
export const INVERTED: ReadonlySet<Criterion> = new Set<Criterion>(["riesgoRegulatorio", "costeDesarrollo"]);

export type Scores = Readonly<Record<Criterion, number>>; // 1–5
export type Weights = Readonly<Record<Criterion, number>>; // 0–5

/** Puntuación ponderada 0–100. Opinión de trabajo, no verdad objetiva. */
export function weightedScore(scores: Scores, weights: Weights): number {
  const keys = Object.keys(weights) as Criterion[];
  const totalWeight = keys.reduce((acc, k) => acc + safe(weights[k]), 0);
  if (totalWeight === 0) return 0;
  const sum = keys.reduce((acc, k) => {
    const raw = Math.min(5, Math.max(1, scores[k] ?? 1));
    const val = INVERTED.has(k) ? 6 - raw : raw;
    return acc + ((val - 1) / 4) * safe(weights[k]);
  }, 0);
  return Math.round((sum / totalWeight) * 100);
}

export const fmtUsd = (v: number | null, digits = 0): string =>
  v === null || !Number.isFinite(v)
    ? "—"
    : "USD " + v.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits });

export const fmtNum = (v: number | null, digits = 1): string =>
  v === null || !Number.isFinite(v) ? "—" : v.toLocaleString("en-US", { maximumFractionDigits: digits });
