import { test } from "node:test";
import assert from "node:assert/strict";
import {
  unitEconomics,
  roundMath,
  projectMrr,
  pilotBudget,
  weightedScore,
  mrrToArr,
  arrToMrr,
  fmtUsd,
} from "../src/lib/finance.ts";

test("ARR es MRR × 12 (ejemplo del documento: 3 × 2,000)", () => {
  const r = unitEconomics({
    clients: 3,
    arpaMonthly: 2000,
    acquisitionSpend: 12000,
    newClients: 6,
    grossMarginPct: 75,
    monthlyChurnPct: 2,
  });
  assert.equal(r.mrr, 6000);
  assert.equal(r.arr, 72000);
  assert.equal(r.cac, 2000);
});

test("LTV usa margen bruto y churn; payback en meses", () => {
  const r = unitEconomics({
    clients: 1,
    arpaMonthly: 1000,
    acquisitionSpend: 3000,
    newClients: 1,
    grossMarginPct: 50,
    monthlyChurnPct: 5,
  });
  assert.equal(r.ltv, 10000);
  assert.equal(r.ltvToCac, 10000 / 3000);
  assert.equal(r.paybackMonths, 6);
});

test("sin churn o sin nuevos clientes devuelve null, no Infinity", () => {
  const r = unitEconomics({
    clients: 2,
    arpaMonthly: 500,
    acquisitionSpend: 1000,
    newClients: 0,
    grossMarginPct: 70,
    monthlyChurnPct: 0,
  });
  assert.equal(r.cac, null);
  assert.equal(r.ltv, null);
  assert.equal(r.ltvToCac, null);
  assert.equal(r.paybackMonths, null);
});

test("entradas negativas o NaN se tratan como cero", () => {
  const r = unitEconomics({
    clients: -4,
    arpaMonthly: Number.NaN,
    acquisitionSpend: -1,
    newClients: 2,
    grossMarginPct: 300,
    monthlyChurnPct: -10,
  });
  assert.equal(r.mrr, 0);
  assert.equal(r.cac, 0);
});

test("conversiones de hitos: USD 1K ARR = USD 83.33 MRR", () => {
  assert.equal(mrrToArr(1000), 12000);
  assert.equal(Number(arrToMrr(1000).toFixed(2)), 83.33);
  assert.equal(mrrToArr(100000), 1200000);
});

test("dilución: 250K sobre 2M pre-money = 11.11%", () => {
  const r = roundMath({ investment: 250000, preMoney: 2000000 });
  assert.equal(r.postMoney, 2250000);
  assert.equal(Number(r.investorPct.toFixed(2)), 11.11);
  assert.equal(Number((r.investorPct + r.foundersPct).toFixed(6)), 100);
});

test("ronda vacía no divide entre cero", () => {
  assert.deepEqual(roundMath({ investment: 0, preMoney: 0 }), { postMoney: 0, investorPct: 0, foundersPct: 100 });
});

test("proyección compuesta incluye el mes 0", () => {
  const p = projectMrr({ startMrr: 1000, monthlyGrowthPct: 10, months: 2 });
  assert.equal(p.length, 3);
  assert.equal(p[0], 1000);
  assert.equal(Math.round(p[2]), 1210);
});

test("presupuesto de piloto suma contingencia", () => {
  const b = pilotBudget({ engineers: 2, monthlyCostPerEngineer: 5000, months: 3, infraMonthly: 1000, contingencyPct: 10 });
  assert.equal(b.base, 33000);
  assert.equal(b.contingency, 3300);
  assert.equal(b.total, 36300);
});

const allFive = {
  dolor: 5,
  acceso: 5,
  diferenciacion: 5,
  tiempoPiloto: 5,
  riesgoRegulatorio: 1,
  margen: 5,
  costeDesarrollo: 1,
  sinergia: 5,
};
const equal = {
  dolor: 1,
  acceso: 1,
  diferenciacion: 1,
  tiempoPiloto: 1,
  riesgoRegulatorio: 1,
  margen: 1,
  costeDesarrollo: 1,
  sinergia: 1,
};

test("scoring invierte riesgo regulatorio y coste de desarrollo", () => {
  assert.equal(weightedScore(allFive, equal), 100);
  assert.equal(weightedScore({ ...allFive, riesgoRegulatorio: 5, costeDesarrollo: 5 }, equal), 75);
});

test("scoring con pesos cero devuelve 0", () => {
  const zero = Object.fromEntries(Object.keys(equal).map((k) => [k, 0])) as typeof equal;
  assert.equal(weightedScore(allFive, zero), 0);
});

test("formato USD y valores nulos", () => {
  assert.equal(fmtUsd(72000), "USD 72,000");
  assert.equal(fmtUsd(null), "—");
});
