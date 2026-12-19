"use client";
import { DATA_ROOM, EVIDENCE_LABEL, GLOSSARY, PENDING, RANGES, ROADMAP, ROADMAP_RULE, SOURCES } from "@/data/content";
import { Screen, Tag } from "@/components/ui";
import type { NavApi, ScreenId } from "@/components/nav";
import type { Evidence } from "@/data/types";

export function Roadmap({ nav }: { readonly nav: NavApi }) {
  return (
    <Screen kicker="Piloto propuesto" title="Roadmap de 90 días" lead="Primero medimos, luego cobramos y después escalamos.">
      <ol className="timeline clean">
        {ROADMAP.map((r) => (
          <li key={r.days} className="tl-item">
            <span className="tl-dot" aria-hidden="true" />
            <div className="card tight" style={{ marginTop: 0 }}>
              <div className="kicker">{r.days}</div>
              <strong>{r.title}</strong>
              <ul className="dots">{r.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
              <dl className="kv">
                <dt>Responsable</dt><dd>{r.owner}</dd>
                <dt>Coste</dt><dd>{r.cost}</dd>
                <dt>Métrica</dt><dd>{r.metric}</dd>
                <dt>Evidencia</dt><dd><span className="status-pill">pendiente</span></dd>
              </dl>
            </div>
          </li>
        ))}
      </ol>
      <p className="small" style={{ color: "var(--yellow)" }}>{ROADMAP_RULE}</p>
      <p className="small">Semáforo de evidencia: <span className="status-pill">pendiente</span> <span className="status-pill s-en-curso">en curso</span> <span className="status-pill s-validado">validado</span> <span className="status-pill s-logrado">logrado</span>. Las fechas exactas se fijan en la sesión de descubrimiento.</p>
      <button type="button" className="btn primary block" onClick={nav.openMeeting}>Preparar reunión con Gerardo</button>
    </Screen>
  );
}

export function DataRoom() {
  return (
    <Screen kicker="Due diligence" title="Data Room" lead="Si un documento no existe, se marca como pendiente de incorporar. No se inventa.">
      {DATA_ROOM.map((d) => (
        <div key={d.name} className="card tight">
          <div className="row">
            <strong>{d.name}</strong>
            <span className={`status-pill ${d.state === "Disponible" ? "s-logrado" : ""}`}>{d.state}</span>
          </div>
          <p className="small" style={{ margin: "4px 0 0" }}>{d.note}</p>
        </div>
      ))}
    </Screen>
  );
}

export function Sources() {
  const kinds: Evidence[] = ["publico", "fundador", "hipotesis", "propuesta", "simulacion"];
  return (
    <Screen kicker="Veracidad" title="Sources & Assumptions" lead="Cuatro categorías, nunca mezcladas, más las simulaciones.">
      <div className="chips">{kinds.map((k) => <Tag key={k} kind={k} />)}</div>
      {kinds.map((k) => {
        const items = SOURCES.filter((s) => s.kind === k);
        if (items.length === 0) return null;
        return (
          <div key={k} className="card">
            <h4>{EVIDENCE_LABEL[k]}</h4>
            {items.map((s) => (
              <div key={s.label} className="claim">
                <strong>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a> : s.label}</strong>
                <span className="small">{s.note}{s.checked ? ` · Consultado: ${s.checked}` : ""}</span>
              </div>
            ))}
          </div>
        );
      })}
      <div className="card">
        <h4>Riesgos y asuntos por validar</h4>
        <ul className="dots">{PENDING.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </Screen>
  );
}

export function Metrics() {
  return (
    <Screen kicker="Pestaña educativa" title="Métricas y definiciones" lead="No hay objetivos universales: son rangos de gestión ajustables por vertical.">
      <div className="card">
        {GLOSSARY.map((g) => (
          <div key={g.term} className="claim"><strong>{g.term}</strong><span className="small">{g.def}</span></div>
        ))}
      </div>
      <div className="card">
        <h4>Ejemplos (DEMO)</h4>
        <p style={{ fontSize: 13.5 }}>3 clientes × USD 2,000 MRR = USD 6,000 MRR = USD 72,000 ARR.</p>
        <p style={{ fontSize: 13.5 }}>USD 12,000 de gasto atribuible / 6 nuevos clientes = USD 2,000 CAC.</p>
        <p style={{ fontSize: 13.5 }}>USD 1K ARR literal = USD 83.33 de MRR. Por eso los hitos usan MRR: $1K MRR = USD 12K ARR.</p>
        <Tag kind="simulacion" />
      </div>
      <div className="card" style={{ padding: 6 }}>
        <table className="tbl">
          <thead><tr><th>Métrica</th><th>SaaS (rango)</th><th>Instituciones financieras</th></tr></thead>
          <tbody>{RANGES.map((r) => <tr key={r.metric}><td>{r.metric}</td><td>{r.saas}</td><td>{r.fin}</td></tr>)}</tbody>
        </table>
        <p className="small" style={{ padding: "0 6px" }}>En finanzas, sumar tiempo de integración, seguridad, aprobación de compliance y CAC enterprise.</p>
      </div>
    </Screen>
  );
}

const MORE: readonly { readonly id: ScreenId; readonly label: string; readonly sub: string }[] = [
  { id: "gerardo", label: "Gerardo & BitInvestment", sub: "Perfil y entidades según fuentes" },
  { id: "kiilonova", label: "Kiilonova", sub: "Arquitectura y demo de agentes" },
  { id: "paymex", label: "Pay Mex", sub: "Mapa, flujo y módulos" },
  { id: "pains", label: "Pain Points / Hipótesis", sub: "Matriz de descubrimiento" },
  { id: "metrics", label: "Métricas y definiciones", sub: "MRR, ARR, CAC, LTV, PMF…" },
  { id: "dataroom", label: "Data Room", sub: "Documentos y pendientes" },
  { id: "sources", label: "Sources & Assumptions", sub: "Fuentes y clasificación" },
];

export function More({ nav }: { readonly nav: NavApi }) {
  return (
    <Screen title="Más" lead="Todas las pantallas de la propuesta.">
      {MORE.map((m) => (
        <button key={m.id} type="button" className="card" style={{ width: "100%", textAlign: "left", cursor: "pointer" }} onClick={() => nav.go(m.id)}>
          <strong>{m.label}</strong>
          <div className="small">{m.sub}</div>
        </button>
      ))}
      <button type="button" className="btn primary block" onClick={nav.openMeeting}>Preparar reunión con Gerardo</button>
    </Screen>
  );
}
