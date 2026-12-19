"use client";
import { useMemo, useState } from "react";
import { DIVISIONS, THESES, VERTICALS } from "@/data/theses";
import type { Division, Vertical } from "@/data/types";
import { Screen, Tag } from "@/components/ui";
import type { NavApi } from "@/components/nav";
import { fmtUsd, mrrToArr } from "@/lib/finance";

type VFilter = Vertical | "all";
type DFilter = Division | 0;

export function Startups({ nav }: { readonly nav: NavApi }) {
  const [q, setQ] = useState("");
  const [v, setV] = useState<VFilter>("all");
  const [d, setD] = useState<DFilter>(0);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return THESES.filter(
      (t) =>
        (v === "all" || t.verticals.includes(v)) &&
        (d === 0 || t.division === d) &&
        (needle === "" || `${t.id} ${t.name} ${t.tagline} ${t.problem}`.toLowerCase().includes(needle)),
    );
  }, [q, v, d]);

  return (
    <Screen
      kicker="Venture building"
      title="22 tesis de startups"
      lead="No son 22 empresas constituidas: son tesis que podrían convertirse en startups, unidades de negocio o módulos licenciables."
    >
      <input type="search" placeholder="Buscar por nombre o problema…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar tesis" />
      <div className="chips" role="group" aria-label="Filtrar por vertical">
        <button type="button" className="chip" aria-pressed={v === "all"} onClick={() => setV("all")}>Todas</button>
        {(Object.keys(VERTICALS) as Vertical[]).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={v === k} onClick={() => setV(k)}>
            {VERTICALS[k]}
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Filtrar por división">
        <button type="button" className="chip" aria-pressed={d === 0} onClick={() => setD(0)}>Todas las divisiones</button>
        {([1, 2, 3, 4] as Division[]).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={d === k} onClick={() => setD(k)}>
            D{k}
          </button>
        ))}
      </div>
      <p className="small">{list.length} de {THESES.length} tesis · <Tag kind="propuesta" /></p>

      {list.length === 0 ? <div className="empty">Sin resultados. Ajusta la búsqueda o los filtros.</div> : null}

      {list.map((t) => (
        <details key={t.id} className="acc">
          <summary>
            <span style={{ color: "var(--sky)" }}>{t.id}</span> · {t.name}
            <span className="small" style={{ display: "block", fontWeight: 400, marginTop: 2 }}>
              D{t.division} {DIVISIONS[t.division]}
            </span>
          </summary>
          <div>
            <p style={{ margin: "0 0 8px" }}><strong>{t.tagline}</strong></p>
            <dl className="kv">
              <dt>Cliente</dt>
              <dd style={{ fontWeight: 400 }}>{t.icp}</dd>
              <dt>Modelo</dt>
              <dd style={{ fontWeight: 400 }}>{t.model}</dd>
              <dt>Precio hipotético</dt>
              <dd>{fmtUsd(t.arpa)}/mes</dd>
              <dt>ARR por cliente (hipótesis)</dt>
              <dd>{fmtUsd(mrrToArr(t.arpa))}</dd>
              <dt>Canal inicial</dt>
              <dd style={{ fontWeight: 400 }}>{t.channels[0]}</dd>
            </dl>
            <p className="small">Problema: {t.problem}</p>
            <p className="small">PMF: {t.pmf}</p>
            <div className="grid3">
              <button type="button" className="btn sm primary" onClick={() => nav.openThesis(t.id, "tesis")}>Abrir tesis</button>
              <button type="button" className="btn sm turq" onClick={() => nav.openThesis(t.id, "presupuesto")}>Simular presupuesto</button>
              <button type="button" className="btn sm yellow" onClick={() => nav.openThesis(t.id, "comite")}>Evaluar con comité</button>
            </div>
          </div>
        </details>
      ))}
    </Screen>
  );
}
