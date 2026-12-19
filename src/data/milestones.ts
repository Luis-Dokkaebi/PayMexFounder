// Recorrido del fundador: 19 hitos, adaptados por tesis.
// Los objetivos de MRR/ARR son hipotéticos; ningún hito arranca como logrado.
import type { Milestone, Thesis } from "./types";

interface Stage {
  readonly key: string;
  readonly label: string;
  readonly owner: string;
  readonly build: (t: Thesis) => Omit<Milestone, "key" | "label" | "owner">;
}

const ch = (t: Thesis, i: number): string => t.channels[i] ?? "Distribución";

const STAGES: readonly Stage[] = [
  {
    key: "idea",
    label: "IDEA",
    owner: "Fundador",
    build: (t) => ({
      detail: `Entrevista de descubrimiento: ${t.problem}`,
      evidence: "≥8 entrevistas con el ICP documentadas",
      exitMetric: "≥5 de 8 confirman el dolor y su coste",
      next: `Agendar entrevistas con: ${t.icp}`,
    }),
  },
  {
    key: "producto",
    label: "PRODUCTO",
    owner: "Fundador + ingeniería",
    build: (t) => ({
      detail: `Prototipo navegable y alcance mínimo: ${t.flow.slice(0, 3).join(" → ")}`,
      evidence: "Prototipo usable por un prospecto sin ayuda",
      exitMetric: "3 prospectos completan el flujo",
      next: t.toBuild,
    }),
  },
  {
    key: "dist1",
    label: "DISTRIBUCIÓN",
    owner: "Fundador",
    build: (t) => ({
      detail: ch(t, 0),
      evidence: "Lista de 30 prospectos calificados",
      exitMetric: "10 reuniones agendadas",
      next: "Definir mensaje y canal de primer contacto",
    }),
  },
  {
    key: "dist2",
    label: "DISTRIBUCIÓN",
    owner: "Fundador",
    build: (t) => ({
      detail: ch(t, 1),
      evidence: "Feedback escrito de cada demo",
      exitMetric: "≥3 piden piloto",
      next: "Ajustar el producto según objeciones repetidas",
    }),
  },
  {
    key: "dist3",
    label: "DISTRIBUCIÓN",
    owner: "Fundador + cliente",
    build: (t) => ({
      detail: `${ch(t, 2)} · ${t.pilot.d30}`,
      evidence: "Acuerdo de piloto con criterios de éxito firmados",
      exitMetric: "Piloto con métrica de éxito definida",
      next: t.pilot.d60,
    }),
  },
  {
    key: "mrr1",
    label: "$1K MRR",
    owner: "Fundador",
    build: (t) => ({
      detail: `Primeros contratos recurrentes que sumen USD 1,000 mensuales (USD 12K ARR). Con ${t.price.split("+")[0].trim()} equivale a ~${Math.max(1, Math.ceil(1000 / t.arpa))} cliente(s).`,
      evidence: "Facturas o contratos firmados",
      exitMetric: "USD 1,000 MRR cobrado, no comprometido",
      next: "Medir uso y churn del primer mes",
    }),
  },
  {
    key: "hire1",
    label: "PRIMERA CONTRATACIÓN",
    owner: "Fundador",
    build: () => ({
      detail: "Solo cuando el margen y la carga lo justifiquen.",
      evidence: "Carga de trabajo medida y margen bruto positivo",
      exitMetric: "Rol cubierto con objetivos trimestrales",
      next: "Definir rol más crítico (ingeniería o ventas)",
    }),
  },
  {
    key: "fund",
    label: "FUNDRAISING",
    owner: "Fundador",
    build: (t) => ({
      detail: `Ronda con métricas, uso de fondos y data room. Uso orientativo: ${t.invest.uses}`,
      evidence: t.evidence.join(" · "),
      exitMetric: "Data room completo y term sheet",
      next: "Preparar métricas mensuales auditables",
    }),
  },
  {
    key: "mrr10",
    label: "$10K MRR",
    owner: "Fundador + ventas",
    build: (t) => ({
      detail: `USD 10,000 MRR = USD 120K ARR (~${Math.ceil(10000 / t.arpa)} clientes al precio hipotético).`,
      evidence: "MRR por cliente y cohortes",
      exitMetric: "USD 10K MRR durante 2 meses seguidos",
      next: "Analizar retención por cohorte",
    }),
  },
  {
    key: "pmf",
    label: "AJUSTE PRODUCTO-MERCADO",
    owner: "Fundador + producto",
    build: (t) => ({
      detail: t.pmf,
      evidence: "Retención, renovaciones, uso y disposición a pagar",
      exitMetric: "Criterio PMF cumplido en un segmento",
      next: "Elegir segmento principal",
    }),
  },
  {
    key: "dist4",
    label: "DISTRIBUCIÓN",
    owner: "Ventas",
    build: (t) => ({
      detail: ch(t, 3),
      evidence: t.pcf,
      exitMetric: "Canal con payback CAC medido",
      next: "Documentar playbook de ventas",
    }),
  },
  {
    key: "dist5",
    label: "DISTRIBUCIÓN",
    owner: "Alianzas",
    build: (t) => ({
      detail: ch(t, 4),
      evidence: "Acuerdo de alianza firmado",
      exitMetric: "≥20% de nuevos clientes vía alianzas",
      next: "Programa de socios",
    }),
  },
  {
    key: "dist6",
    label: "DISTRIBUCIÓN",
    owner: "Customer success",
    build: (t) => ({
      detail: ch(t, 5),
      evidence: "NRR por cohorte",
      exitMetric: "NRR ≥100%",
      next: "Plan de expansión por cuenta",
    }),
  },
  {
    key: "mrr100",
    label: "$100K MRR",
    owner: "Equipo directivo",
    build: () => ({
      detail: "USD 100,000 MRR = USD 1.2M ARR.",
      evidence: "Estados financieros y métricas auditadas",
      exitMetric: "USD 100K MRR con margen bruto objetivo",
      next: "Revisar concentración de clientes",
    }),
  },
  {
    key: "team",
    label: "EL EQUIPO CRECE",
    owner: "Equipo directivo",
    build: () => ({
      detail: "Contratación por función y productividad.",
      evidence: "Ingreso por empleado y plan de contratación",
      exitMetric: "Productividad estable al crecer",
      next: "Plan organizacional",
    }),
  },
  {
    key: "ent",
    label: "INGRESOS EMPRESARIALES",
    owner: "Ventas enterprise",
    build: (t) => ({
      detail: `Contratos enterprise y expansión para ${t.icp}`,
      evidence: "Contratos anuales firmados",
      exitMetric: "≥30% del ARR en contratos anuales",
      next: "Seguridad y compliance enterprise",
    }),
  },
  {
    key: "board",
    label: "CONSEJO DIRECTIVO",
    owner: "Fundadores + inversionistas",
    build: () => ({
      detail: "Gobierno y supervisión.",
      evidence: "Actas y reportes trimestrales",
      exitMetric: "Consejo con independiente",
      next: "Calendario de sesiones",
    }),
  },
  {
    key: "hires",
    label: "MÁS CONTRATACIONES",
    owner: "Equipo directivo",
    build: (t) => ({
      detail: `Solo según economía unitaria (margen bruto objetivo ${t.grossMargin}%).`,
      evidence: "LTV/CAC y payback por canal",
      exitMetric: "LTV/CAC ≥3 sostenido",
      next: "Contratar por canal rentable",
    }),
  },
  {
    key: "dist7",
    label: "DISTRIBUCIÓN",
    owner: "Equipo directivo",
    build: (t) => ({
      detail: ch(t, 6),
      evidence: "Prueba de mercado en el nuevo segmento",
      exitMetric: "Primer cliente pagando en el nuevo segmento",
      next: "Evaluar regulación local",
    }),
  },
];

export function buildMilestones(t: Thesis): Milestone[] {
  return STAGES.map((s) => ({ key: s.key, label: s.label, owner: s.owner, ...s.build(t) }));
}

export const STATUS_ORDER = ["pendiente", "en curso", "validado", "logrado"] as const;
