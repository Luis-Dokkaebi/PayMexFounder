"use client";
import { useState } from "react";
import { PAIN_DISCLAIMER, PAINS } from "@/data/content";
import { VERTICALS } from "@/data/theses";
import type { Vertical } from "@/data/types";
import { Screen, Tag } from "@/components/ui";

export function Pains() {
  const [v, setV] = useState<Vertical | "all">("all");
  const list = PAINS.filter((p) => v === "all" || p.vertical === v);
  return (
    <Screen kicker="Matriz de descubrimiento" title="Dolores hipotéticos de un fondo" lead="Dolor → pregunta → solución → prueba → métrica → riesgo. Nada de esto es un hecho confirmado.">
      <div className="chips" role="group" aria-label="Filtrar por vertical">
        <button type="button" className="chip" aria-pressed={v === "all"} onClick={() => setV("all")}>Todos</button>
        {(Object.keys(VERTICALS) as Vertical[]).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={v === k} onClick={() => setV(k)}>{VERTICALS[k]}</button>
        ))}
      </div>
      {list.length === 0 ? <div className="empty">Sin hipótesis en este filtro.</div> : null}
      {list.map((p) => (
        <details key={p.id} className="acc">
          <summary>{p.id}. {p.pain}</summary>
          <div>
            <Tag kind="hipotesis" />
            <dl className="kv" style={{ gridTemplateColumns: "100px 1fr", marginTop: 8 }}>
              <dt>Pregunta</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.question}</dd>
              <dt>Solución</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.solution}</dd>
              <dt>Prueba</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.test}</dd>
              <dt>Métrica</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.metric}</dd>
              <dt>Riesgo</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.risk}</dd>
              <dt>Evidencia</dt><dd style={{ fontWeight: 400, textAlign: "left" }}>{p.evidenceNeeded}</dd>
            </dl>
            <p className="small" style={{ color: "var(--yellow)" }}>{PAIN_DISCLAIMER}</p>
          </div>
        </details>
      ))}
    </Screen>
  );
}
