export type ScreenId =
  | "home"
  | "gerardo"
  | "kiilonova"
  | "paymex"
  | "pains"
  | "startups"
  | "detail"
  | "committee"
  | "roadmap"
  | "dataroom"
  | "sources"
  | "metrics"
  | "more";

export interface NavApi {
  readonly go: (s: ScreenId) => void;
  readonly openThesis: (id: string, tab?: DetailTab) => void;
  readonly openMeeting: () => void;
  readonly notify: (msg: string) => void;
}

export type DetailTab = "tesis" | "recorrido" | "presupuesto" | "comite";

export const SCREEN_TITLES: Readonly<Record<ScreenId, string>> = {
  home: "Executive Brief",
  gerardo: "Gerardo & BitInvestment",
  kiilonova: "Kiilonova",
  paymex: "Pay Mex",
  pains: "Pain Points / Hipótesis",
  startups: "22 Startups",
  detail: "Ficha de tesis",
  committee: "Investment Committee",
  roadmap: "Roadmap / 90 días",
  dataroom: "Data Room",
  sources: "Sources & Assumptions",
  metrics: "Métricas y definiciones",
  more: "Más",
};

export const BOTTOM: readonly { readonly id: ScreenId; readonly label: string; readonly ico: string }[] = [
  { id: "home", label: "Inicio", ico: "⌂" },
  { id: "startups", label: "Startups", ico: "◫" },
  { id: "committee", label: "Comité", ico: "⚖" },
  { id: "roadmap", label: "90 días", ico: "⟶" },
  { id: "more", label: "Más", ico: "☰" },
];
