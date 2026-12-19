import type { Scores } from "@/lib/finance";

/** Clasificación de veracidad exigida por el documento de especificaciones. */
export type Evidence = "publico" | "fundador" | "hipotesis" | "propuesta" | "simulacion";

export type Vertical = "trading" | "risk" | "crypto" | "payments" | "trade" | "enterprise";

export type Division = 1 | 2 | 3 | 4;

export interface Thesis {
  readonly id: string; // "01" … "22"
  readonly division: Division;
  readonly name: string;
  readonly tagline: string; // A
  readonly verticals: readonly Vertical[];
  readonly problem: string; // B
  readonly icp: string; // C
  readonly flow: readonly string[]; // D (flujo de usuario)
  readonly kiilonova: string; // E
  readonly paymex: string; // F
  readonly bitinvestment: string; // G
  readonly built: string; // H — declarado/implementado
  readonly toBuild: string; // H — por construir
  readonly model: string; // I
  readonly price: string; // J
  readonly priceWhy: string; // J
  readonly arpa: number; // USD/mes, hipotético, para simuladores
  readonly cacHint: number; // USD, hipotético
  readonly grossMargin: number; // %
  readonly churn: number; // % mensual
  readonly pmf: string; // M
  readonly pcf: string; // N
  readonly risks: { readonly tec: string; readonly reg: string; readonly com: string; readonly comp: string }; // O
  readonly pilot: { readonly d30: string; readonly d60: string; readonly d90: string }; // P
  readonly invest: { readonly amount: number; readonly uses: string }; // Q
  readonly evidence: readonly string[]; // R
  readonly valuation: { readonly preseed: string; readonly seed: string; readonly a: string }; // S
  readonly questions: readonly string[]; // T
  /** Etiquetas propias para los hitos de distribución, en orden de aparición (7). */
  readonly channels: readonly [string, string, string, string, string, string, string];
  readonly scores: Scores;
}

export type MilestoneStatus = "pendiente" | "en curso" | "validado" | "logrado";

export interface Milestone {
  readonly key: string;
  readonly label: string;
  readonly detail: string;
  readonly evidence: string;
  readonly owner: string;
  readonly exitMetric: string;
  readonly next: string;
}

export interface Pain {
  readonly id: number;
  readonly vertical: Vertical;
  readonly pain: string;
  readonly question: string;
  readonly solution: string;
  readonly test: string;
  readonly metric: string;
  readonly risk: string;
  readonly evidenceNeeded: string;
}

export interface Source {
  readonly label: string;
  readonly url?: string;
  readonly kind: Evidence;
  readonly note: string;
  readonly checked?: string; // fecha de consulta
}
