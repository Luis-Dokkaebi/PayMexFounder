"use client";
import { useCallback, useMemo, useState } from "react";
import { DIVISIONS, VERTICALS, findThesis } from "@/data/theses";
import { buildMilestones, STATUS_ORDER } from "@/data/milestones";
import type { MilestoneStatus, Thesis } from "@/data/types";
import { DemoNote, NumField, Screen, Stat, Tag } from "@/components/ui";
import type { DetailTab, NavApi } from "@/components/nav";
import { useLocalState } from "@/lib/useLocalState";
import { downloadText, thesisToText } from "@/lib/export";
import { fmtNum, fmtUsd, pilotBudget, roundMath, unitEconomics, weightedScore, type Criterion } from "@/lib/finance";
import { CRITERIA, DEFAULT_WEIGHTS } from "./criteria";

type StatusMap = Record<string, Record<string, MilestoneStatus>>;

const isStatusMap = (v: unknown): v is StatusMap =>
  typeof v === "object" && v !== null &&
  Object.values(v as Record<string, unknown>).every(
    (m) => typeof m === "object" && m !== null && Object.values(m as Record<string, unknown>).every((s) => (STATUS_ORDER as readonly unknown[]).includes(s)),
  );

const TABS: readonly { readonly id: DetailTab; readonly label: string }[] = [
  { id: "tesis", label: "Tesis" },
  { id: "recorrido", label: "Recorrido" },
  { id: "presupuesto", label: "Presupuesto" },
  { id: "comite", label: "Comité" },
];

interface Props {
  readonly id: string;
  readonly tab: DetailTab;
  readonly onTab: (t: DetailTab) => void;
  readonly nav: NavApi;
}

export function StartupDetail({ id, tab, onTab, nav }: Props) {
  const t = findThesis(id);
  if (!t) {
    return (
      <div className="empty">
        Tesis no encontrada.
        <button type="button" className="btn block" onClick={() => nav.go("startups")}>Volver al listado</button>
      </div>
    );
  }
  const prev = String(Math.max(1, Number(t.id) - 1)).padStart(2, "0");
  const next = String(Math.min(22, Number(t.id) + 1)).padStart(2, "0");

  return (
    <Screen kicker={`Tesis ${t.id} · D${t.division} ${DIVISIONS[t.division]}`} title={t.name} lead={t.tagline}>
      <div className="chips">
        {t.verticals.map((v) => (
          <span key={v} className="tag fundador">{VERTICALS[v]}</span>
        ))}
        <Tag kind="propuesta" />
      </div>
      <div className="chips" role="tablist" aria-label="Secciones de la ficha">
        {TABS.map((x) => (
          <button key={x.id} type="button" role="tab" className="chip" aria-selected={tab === x.id} aria-pressed={tab === x.id} onClick={() => onTab(x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      {tab === "tesis" ? <ThesisBody t={t} /> : null}
      {tab === "recorrido" ? <Journey t={t} /> : null}
      {tab === "presupuesto" ? <Budget t={t} /> : null}
      {tab === "comite" ? <OneCommittee t={t} nav={nav} /> : null}

      <div className="grid2" style={{ marginTop: 12 }}>
        <button
          type="button"
          className="btn sm"
          onClick={() => {
            const ok = downloadText(`tesis-${t.id}-${t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`, thesisToText(t));
            nav.notify(ok ? "Ficha exportada como TXT (archivo local)" : "No se pudo exportar en este navegador");
          }}
        >
          Exportar TXT
        </button>
        <button type="button" className="btn sm" onClick={() => window.print()}>Imprimir / PDF</button>
        <button type="button" className="btn sm" onClick={() => nav.openThesis(prev, tab)} disabled={t.id === "01"}>‹ Anterior</button>
        <button type="button" className="btn sm" onClick={() => nav.openThesis(next, tab)} disabled={t.id === "22"}>Siguiente ›</button>
      </div>
    </Screen>
  );
}

function Field({ k, label, children }: { readonly k: string; readonly label: string; readonly children: React.ReactNode }) {
  return (
    <div className="claim">
      <span className="small" style={{ color: "var(--sky)", fontWeight: 700 }}>{k}. {label}</span>
      <span>{children}</span>
    </div>
  );
}

function ThesisBody({ t }: { readonly t: Thesis }) {
  return (
    <div className="card">
      <Field k="B" label="Problema">{t.problem}</Field>
      <Field k="C" label="Cliente ideal (ICP)">{t.icp}</Field>
      <Field k="D" label="Solución y flujo">
        <ol style={{ margin: "4px 0 0", paddingLeft: 18 }}>
          {t.flow.map((f) => <li key={f}>{f}</li>)}
        </ol>
      </Field>
      <Field k="E" label="Qué aporta Kiilonova">{t.kiilonova}</Field>
      <Field k="F" label="Qué aporta Pay Mex">{t.paymex}</Field>
      <Field k="G" label="Qué podría aportar BitInvestment (por validar)">{t.bitinvestment}</Field>
      <Field k="H" label="Arquitectura">
        <strong>Implementado/declarado:</strong> {t.built}
        <br />
        <strong>Por construir:</strong> {t.toBuild}
      </Field>
      <Field k="I" label="Modelo de negocio">{t.model}</Field>
      <Field k="J" label="Precio inicial hipotético">{t.price} <span className="small">— {t.priceWhy}</span></Field>
      <Field k="M" label="Criterio Product-Market Fit">{t.pmf}</Field>
      <Field k="N" label="Criterio Product-Channel Fit">{t.pcf}</Field>
      <Field k="O" label="Riesgos">
        <ul className="dots">
          <li><strong>Técnico:</strong> {t.risks.tec}</li>
          <li><strong>Regulatorio:</strong> {t.risks.reg}</li>
          <li><strong>Comercial:</strong> {t.risks.com}</li>
          <li><strong>Competencia:</strong> {t.risks.comp}</li>
        </ul>
      </Field>
      <Field k="P" label="Piloto 30/60/90">
        <ul className="dots">
          <li><strong>30 días:</strong> {t.pilot.d30}</li>
          <li><strong>60 días:</strong> {t.pilot.d60}</li>
          <li><strong>90 días:</strong> {t.pilot.d90}</li>
        </ul>
      </Field>
      <Field k="Q" label="Qué invertiría BitInvestment y en qué">{fmtUsd(t.invest.amount)} (hipótesis) — {t.invest.uses}</Field>
      <Field k="R" label="Evidencia antes de levantar capital">
        <ul className="dots">{t.evidence.map((e) => <li key={e}>{e}</li>)}</ul>
      </Field>
      <Field k="S" label="Valoración orientativa (escenario, no tasación)">
        Pre-seed: {t.valuation.preseed} · Seed: {t.valuation.seed} · Serie A: {t.valuation.a}
      </Field>
      <Field k="T" label="Preguntas para Gerardo">
        <ul className="dots">{t.questions.map((q) => <li key={q}>{q}</li>)}</ul>
      </Field>
      <p className="small">K (recorrido) y L (métricas) en las pestañas Recorrido y Presupuesto.</p>
    </div>
  );
}

function Journey({ t }: { readonly t: Thesis }) {
  const milestones = useMemo(() => buildMilestones(t), [t]);
  const [map, setMap, persisted] = useLocalState<StatusMap>("pmf-milestones-v1", {}, isStatusMap);
  const [open, setOpen] = useState<string | null>(null);
  const mine = map[t.id] ?? {};

  const setStatus = useCallback(
    (key: string, s: MilestoneStatus) => setMap({ ...map, [t.id]: { ...mine, [key]: s } }),
    [map, mine, setMap, t.id],
  );
  const reset = (): void => {
    const { [t.id]: _drop, ...rest } = map;
    setMap(rest);
  };
  const done = milestones.filter((m) => (mine[m.key] ?? "pendiente") === "logrado").length;

  return (
    <div>
      <DemoNote text="Panel demo · estados simulados" />
      <p className="small">
        Recorrido del fundador: {done}/{milestones.length} hitos marcados como logrados. Ningún hito arranca como logrado sin evidencia.
        {persisted ? " Los cambios se guardan solo en este navegador." : " Los cambios no se guardarán (almacenamiento local no disponible)."}
      </p>
      <p className="small">$1K MRR = USD 12K ARR · $10K MRR = USD 120K ARR · $100K MRR = USD 1.2M ARR. Objetivos hipotéticos, no ingresos existentes.</p>
      <ol className="timeline clean">
        {milestones.map((m, i) => {
          const s = mine[m.key] ?? "pendiente";
          const isOpen = open === m.key;
          return (
            <li key={m.key} className="tl-item" data-status={s}>
              <span className="tl-dot" aria-hidden="true" />
              <button type="button" className="tl-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : m.key)}>
                <span>
                  <span className="lbl">{String(i + 1).padStart(2, "0")} · {m.label}</span>
                  <span className="sub">{m.detail.length > 90 ? `${m.detail.slice(0, 88)}…` : m.detail}</span>
                </span>
                <span className={`status-pill s-${s.replace(" ", "-")}`}>{s}</span>
              </button>
              {isOpen ? (
                <div className="tl-body">
                  <p style={{ margin: "0 0 8px" }}>{m.detail}</p>
                  <dl>
                    <dt>Evidencia</dt><dd>{m.evidence}</dd>
                    <dt>Responsable</dt><dd>{m.owner}</dd>
                    <dt>Métrica salida</dt><dd>{m.exitMetric}</dd>
                    <dt>Próxima acción</dt><dd>{m.next}</dd>
                  </dl>
                  <div className="chips" role="group" aria-label="Cambiar estado (demo)">
                    {STATUS_ORDER.map((x) => (
                      <button key={x} type="button" className="chip" aria-pressed={s === x} onClick={() => setStatus(m.key, x)}>
                        {x}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
      <button type="button" className="btn sm block" onClick={reset}>Restablecer estados de esta tesis</button>
    </div>
  );
}

function Budget({ t }: { readonly t: Thesis }) {
  const [clients, setClients] = useState(3);
  const [arpa, setArpa] = useState(t.arpa);
  const [spend, setSpend] = useState(t.cacHint * 3);
  const [newC, setNewC] = useState(3);
  const [gm, setGm] = useState(t.grossMargin);
  const [churn, setChurn] = useState(t.churn);
  const ue = unitEconomics({ clients, arpaMonthly: arpa, acquisitionSpend: spend, newClients: newC, grossMarginPct: gm, monthlyChurnPct: churn });

  const [eng, setEng] = useState(2);
  const [engCost, setEngCost] = useState(6000);
  const [months, setMonths] = useState(3);
  const [infra, setInfra] = useState(800);
  const [cont, setCont] = useState(15);
  const pb = pilotBudget({ engineers: eng, monthlyCostPerEngineer: engCost, months, infraMonthly: infra, contingencyPct: cont });

  return (
    <div>
      <DemoNote />
      <div className="card">
        <h4>L. Métricas (simulador)</h4>
        <div className="grid2">
          <NumField label="Clientes" value={clients} onChange={setClients} />
          <NumField label="MRR por cliente (USD)" value={arpa} onChange={setArpa} step={50} />
          <NumField label="Gasto adquisición (USD)" value={spend} onChange={setSpend} step={500} />
          <NumField label="Nuevos clientes" value={newC} onChange={setNewC} />
          <NumField label="Margen bruto %" value={gm} onChange={setGm} max={100} />
          <NumField label="Churn mensual %" value={churn} onChange={setChurn} max={100} step={0.1} />
        </div>
        <div className="grid3" style={{ marginTop: 8 }}>
          <Stat label="MRR" value={fmtUsd(ue.mrr)} />
          <Stat label="ARR" value={fmtUsd(ue.arr)} />
          <Stat label="CAC" value={fmtUsd(ue.cac)} />
          <Stat label="LTV" value={fmtUsd(ue.ltv)} />
          <Stat label="LTV/CAC" value={ue.ltvToCac === null ? "—" : `${fmtNum(ue.ltvToCac)}×`} />
          <Stat label="Payback CAC" value={ue.paybackMonths === null ? "—" : `${fmtNum(ue.paybackMonths)} m`} />
        </div>
        <p className="small">Conversión piloto-a-cliente, uso y coste por ejecución: medir en el piloto; no hay datos aún.</p>
      </div>
      <div className="card">
        <h4>Presupuesto de piloto (hipótesis)</h4>
        <div className="grid2">
          <NumField label="Ingenieros" value={eng} onChange={setEng} />
          <NumField label="Coste/ingeniero/mes (USD)" value={engCost} onChange={setEngCost} step={500} />
          <NumField label="Meses" value={months} onChange={setMonths} max={12} />
          <NumField label="Infraestructura/mes (USD)" value={infra} onChange={setInfra} step={100} />
          <NumField label="Contingencia %" value={cont} onChange={setCont} max={100} />
        </div>
        <div className="grid3" style={{ marginTop: 8 }}>
          <Stat label="Base" value={fmtUsd(pb.base)} />
          <Stat label="Contingencia" value={fmtUsd(pb.contingency)} />
          <Stat label="Total" value={fmtUsd(pb.total)} />
        </div>
        <p className="small">Referencia de la ficha: {fmtUsd(t.invest.amount)} — {t.invest.uses}</p>
      </div>
      <RoundBox />
    </div>
  );
}

export function RoundBox() {
  const [inv, setInv] = useState(250000);
  const [pre, setPre] = useState(2000000);
  const r = roundMath({ investment: inv, preMoney: pre });
  return (
    <div className="card">
      <h4>Dilución (simulación)</h4>
      <div className="grid2">
        <NumField label="Inversión (USD)" value={inv} onChange={setInv} step={25000} />
        <NumField label="Valoración pre-money (USD)" value={pre} onChange={setPre} step={100000} />
      </div>
      <div className="grid3" style={{ marginTop: 8 }}>
        <Stat label="Post-money" value={fmtUsd(r.postMoney)} />
        <Stat label="% inversionista" value={`${fmtNum(r.investorPct, 2)}%`} />
        <Stat label="% fundadores" value={`${fmtNum(r.foundersPct, 2)}%`} />
      </div>
      <div className="bar" aria-hidden="true" style={{ marginTop: 8 }}>
        <span style={{ width: `${Math.min(100, r.investorPct)}%`, background: "var(--yellow)" }} />
      </div>
      <p className="small">Antes de pool de opciones. Precio de licencia, implementación e inversión accionaria son conceptos distintos. Sujeto a due diligence.</p>
    </div>
  );
}

function OneCommittee({ t, nav }: { readonly t: Thesis; readonly nav: NavApi }) {
  const score = weightedScore(t.scores, DEFAULT_WEIGHTS);
  return (
    <div className="card">
      <h4>Scoring de trabajo</h4>
      <p className="small">Opinión de trabajo con pesos iguales, no verdad objetiva. Ajusta pesos en el comité.</p>
      {(Object.keys(CRITERIA) as Criterion[]).map((c) => (
        <div key={c} style={{ margin: "6px 0" }}>
          <div className="row" style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
            <span>{CRITERIA[c]}</span>
            <strong>{t.scores[c]}/5</strong>
          </div>
          <div className="bar"><span style={{ width: `${(t.scores[c] / 5) * 100}%` }} /></div>
        </div>
      ))}
      <Stat label="Puntuación ponderada (0–100)" value={String(score)} />
      <button type="button" className="btn yellow block" onClick={() => nav.go("committee")}>Abrir comité completo</button>
    </div>
  );
}
