// Exportación local (TXT) y textos generados. No envía nada por red.
import type { Thesis } from "@/data/types";
import { DISCOVERY, PAIN_DISCLAIMER, PAINS, ROADMAP } from "@/data/content";
import { buildMilestones } from "@/data/milestones";
import { DIVISIONS } from "@/data/theses";
import { fmtUsd } from "./finance";

const DEMO = "DEMO / NO SON RESULTADOS REALES. Propuesta de colaboración — no es una oferta de inversión vinculante.";

export function downloadText(filename: string, text: string): boolean {
  try {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}

export function thesisToText(t: Thesis): string {
  const m = buildMilestones(t)
    .map((x, i) => `${String(i + 1).padStart(2, "0")}. ${x.label} — ${x.detail}\n    Evidencia: ${x.evidence} | Métrica de salida: ${x.exitMetric}`)
    .join("\n");
  return [
    `TESIS ${t.id} · ${t.name}`,
    `División: ${DIVISIONS[t.division]}`,
    DEMO,
    "",
    `A. Posicionamiento: ${t.tagline}`,
    `B. Problema: ${t.problem}`,
    `C. ICP: ${t.icp}`,
    `D. Flujo: ${t.flow.join(" → ")}`,
    `E. Kiilonova: ${t.kiilonova}`,
    `F. Pay Mex: ${t.paymex}`,
    `G. BitInvestment (por validar): ${t.bitinvestment}`,
    `H. Implementado/declarado: ${t.built}`,
    `   Por construir: ${t.toBuild}`,
    `I. Modelo: ${t.model}`,
    `J. Precio hipotético: ${t.price} — ${t.priceWhy}`,
    `M. PMF: ${t.pmf}`,
    `N. Product-Channel Fit: ${t.pcf}`,
    `O. Riesgos: técnico: ${t.risks.tec} | regulatorio: ${t.risks.reg} | comercial: ${t.risks.com} | competencia: ${t.risks.comp}`,
    `P. Piloto: 30d ${t.pilot.d30} | 60d ${t.pilot.d60} | 90d ${t.pilot.d90}`,
    `Q. Inversión orientativa: ${fmtUsd(t.invest.amount)} — ${t.invest.uses}`,
    `R. Evidencia antes de levantar: ${t.evidence.join("; ")}`,
    `S. Valoración (escenario, no tasación): pre-seed ${t.valuation.preseed}; seed ${t.valuation.seed}; serie A ${t.valuation.a}`,
    `T. Preguntas para Gerardo: ${t.questions.join(" / ")}`,
    "",
    "K. Recorrido del fundador",
    m,
  ].join("\n");
}

export function meetingAgenda(selected: readonly Thesis[]): string {
  const theses = selected.length > 0 ? selected : [];
  return [
    "AGENDA · Reunión con Gerardo (borrador generado localmente)",
    DEMO,
    "Duración sugerida: 60 minutos. Confidencial.",
    "",
    "1. (5 min) Vamos al grano: objetivo de la reunión y qué NO estamos pidiendo hoy.",
    "2. (10 min) BitInvestment hoy: productos en producción, entidades y jurisdicciones (validar).",
    "3. (10 min) Kiilonova y Pay Mex: qué está declarado, qué es demo y qué falta probar.",
    "4. (15 min) Dolores hipotéticos — elegir 2 o 3:",
    ...PAINS.slice(0, 5).map((p) => `   - ${p.pain}: ${p.question}`),
    `   Nota: ${PAIN_DISCLAIMER}`,
    "5. (10 min) Tesis a discutir:",
    ...(theses.length > 0
      ? theses.map((t) => `   - ${t.id} ${t.name}: ${t.questions[0] ?? ""}`)
      : ["   - 01 QuantBrain y 02 RiskGuard (sugeridas para el piloto)"]),
    "6. (5 min) Piloto de 90 días:",
    ...ROADMAP.map((r) => `   - ${r.days}: ${r.title}`),
    "7. (5 min) Próximos pasos: NDA, acceso a datos de prueba, criterios de éxito, IP.",
    "",
    "PREGUNTAS DE DESCUBRIMIENTO",
    ...DISCOVERY.map((q, i) => `${i + 1}. ${q}`),
  ].join("\n");
}
