import { FINANCE_THESES } from "./theses-finance";
import { TRADE_THESES } from "./theses-trade";
import type { Division, Thesis, Vertical } from "./types";

export const THESES: readonly Thesis[] = [...FINANCE_THESES, ...TRADE_THESES];

export const DIVISIONS: Readonly<Record<Division, string>> = {
  1: "Quantitative Finance",
  2: "Crypto, Payments & Financial Infrastructure",
  3: "Pay Mex Trade & Commerce",
  4: "Enterprise AI & Industrial",
};

export const VERTICALS: Readonly<Record<Vertical, string>> = {
  trading: "Trading",
  risk: "Risk",
  crypto: "Crypto",
  payments: "Payments",
  trade: "Trade",
  enterprise: "Enterprise",
};

export const findThesis = (id: string): Thesis | undefined => THESES.find((t) => t.id === id);
