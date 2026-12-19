"use client";
import { useMemo, useState } from "react";
import { THESES } from "@/data/theses";
import { BUILD_VS, OPTIONS } from "@/data/content";
import { DemoNote, NumField, Stat } from "@/components/ui";
import type { NavApi } from "@/components/nav";
import { fmtUsd, projectMrr, weightedScore, type Criterion, type Weights } from "@/lib/finance";
import { CRITERIA, DEFAULT_WEIGHTS } from "./criteria";
import { RoundBox } from "./StartupDetail";

const SCENARIOS = [
  { name: "Conservador", growth: 5 },
  { name: "Base", growth: 10 },
  { name: "Ambicioso", growth: 18 },
] as const;

export function Committee({ nav }: { readonly nav: NavApi }) {
  const [weights, setWeights] = useState<Weights>(DEFAULT_WEIGHTS);
  const [startMrr, setStartMrr] = useState(2000);
  const ranked = useMemo(
    () => THESES.map((t) => ({ t, score: weightedScore(t.scores, weights) })).sort((a, b) => b.score - a.score),
    [weights],
  );

  return (
    <section aria-labelledby="committee-title">
      <div className="kicker">Investment Committee</div>
      <h2 id="committee-title" className="screen-title">Que los números hablen</h2>
      <p className="lead">El scoring es una opinión de trabajo, no verdad objetiva. Ajusta los pesos según tu criterio.</p>
      <DemoNote text="Simulación · sujeto a due diligence" />

      <details className="acc" open>
        <summary>Pesos del scoring (0–5)</summary>
        <div>
          {(Object.keys(CRITERIA) as Criterion[]).map((c) => (
            <label key={c} className="field" style={{ margin: "6px 0" }}>
              <span style={{ display: "flex", justifyContent: "space-between" }}>
                {CRITERIA[c]} <strong style={{ color: "var(--white)" }}>{weights[c]}</strong>
              </span>
              <input type="range" min={0} max={5} step={1} value={weights[c]} onChange={(e) => setWeights({ ...weights, [c]: Number(e.target.value) })} />
            </label>
          ))}
          <button type="button" className="btn sm block" onClick={() => setWeights(DEFAULT_WEIGHTS)}>Restablecer pesos</button>
        </div>
      </details>

      <div className="card" style={{ padding: 6 }}>
        <table className="tbl">
          <thead>
            <tr><th>#</th><th>Tesis</th><th style={{ width: 90 }}>Score</th></tr>
          </thead>
          <tbody>
            {ranked.map(({ t, score }, i) => (
              <tr key={t.id} className="clickable" tabIndex={0} onClick={() => nav.openThesis(t.id, "comite")} onKeyDown={(e) => { if (e.key === "Enter") nav.openThesis(t.id, "comite"); }}>
                <td>{i + 1}</td>
                <td><span style={{ color: "var(--sky)" }}>{t.id}</span> {t.name}</td>
                <td>
                  <strong>{score}</strong>
                  <div className="bar"><span style={{ width: `${score}%` }} /></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h4>Escenarios de MRR a 24 meses</h4>
        <NumField label="MRR inicial tras piloto (USD, hipotético)" value={startMrr} onChange={setStartMrr} step={500} />
        <div className="grid3" style={{ marginTop: 8 }}>
          {SCENARIOS.map((s) => {
            const p = projectMrr({ startMrr, monthlyGrowthPct: s.growth, months: 24 });
            return <Stat key={s.name} label={`${s.name} (${s.growth}%/mes) · MRR m24`} value={fmtUsd(p[24] ?? 0)} />;
          })}
        </div>
        <p className="small">Crecimiento compuesto ilustrativo. No es pronóstico.</p>
      </div>

      <RoundBox />

      <div className="card">
        <h4>Construir vs licenciar vs invertir</h4>
        <table className="tbl">
          <thead><tr><th>Camino</th><th>Tiempo</th><th>Coste</th><th>Control</th></tr></thead>
          <tbody>{BUILD_VS.map((b) => <tr key={b.path}><td>{b.path}</td><td>{b.time}</td><td>{b.cost}</td><td>{b.control}</td></tr>)}</tbody>
        </table>
      </div>

      <div className="card">
        <h4>Opciones de alianza</h4>
        {OPTIONS.map((o) => (
          <div key={o.name} className="claim">
            <strong>{o.name}</strong>
            <span className="small">+ {o.pros} · − {o.cons}</span>
          </div>
        ))}
        <p className="small">Recomendación: iniciar con piloto pagado y derechos de propiedad intelectual claramente definidos. No se suman valoraciones hipotéticas de las 22 tesis para valorar Kiilonova. Múltiplos de ARR solo con calidad de ingreso, crecimiento, margen, concentración y retención explicados.</p>
      </div>
    </section>
  );
}
