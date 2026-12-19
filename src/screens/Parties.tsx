"use client";
import { useEffect, useState } from "react";
import {
  AGENT_STEPS,
  ENTITIES,
  FOUNDER_FACTS,
  GERARDO,
  KIILONOVA_STACK,
  KIILONOVA_STATUS,
  PAYMEX_FLOW,
  PAYMEX_MODULES,
  CHECKED,
} from "@/data/content";
import { ClaimRow, Screen, Tag } from "@/components/ui";
import type { NavApi } from "@/components/nav";

export function Gerardo({ nav }: { readonly nav: NavApi }) {
  return (
    <Screen kicker="Perfil basado en fuentes" title="Gerardo & BitInvestment" lead={`Solo lo que las fuentes públicas respaldan. Consulta: ${CHECKED}.`}>
      <div className="card">
        <h4>Gerardo Martínez</h4>
        {GERARDO.map((c) => (
          <ClaimRow key={c.text} claim={c} />
        ))}
      </div>
      {ENTITIES.map((e) => (
        <details key={e.name} className="acc" open={e.name === "BitInvestment"}>
          <summary>{e.name}</summary>
          <div>
            <h4>Qué es</h4>
            <ClaimRow claim={e.what} />
            <h4>Qué problema resuelve</h4>
            <ClaimRow claim={e.problem} />
            <h4>Producto o servicio</h4>
            <ClaimRow claim={e.product} />
            <h4>Usuario / cliente</h4>
            <ClaimRow claim={e.customer} />
            <h4>Modelo de ingresos</h4>
            <ClaimRow claim={e.revenue} />
            <h4>Estado</h4>
            <ClaimRow claim={e.status} />
            <h4>Preguntas para la reunión</h4>
            <ul className="dots">
              {e.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </details>
      ))}
      <p className="small">No afirmamos que BitInvestment use Kiilonova o Pay Mex, ni que Gerardo haya aceptado, invertido o pagado por alguna solución.</p>
      <button type="button" className="btn block" onClick={() => nav.go("sources")}>
        Ver fuentes y pendientes
      </button>
    </Screen>
  );
}

export function Kiilonova({ nav }: { readonly nav: NavApi }) {
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < AGENT_STEPS.length;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep((s) => s + 1), 900);
    return () => window.clearTimeout(id);
  }, [running, step]);

  return (
    <Screen
      kicker="Infraestructura de agentes"
      title="Kiilonova"
      lead="Arquitectura semántica de agentes autoevolutivos y recursivos. No es un chatbot ni solamente OCR."
    >
      <div className="card">
        <div className="row">
          <h4 style={{ margin: 0 }}>Estado declarado</h4>
          <Tag kind="fundador" />
        </div>
        <div className="grid2" style={{ marginTop: 8 }}>
          {KIILONOVA_STATUS.map((s) => (
            <div key={s.k} className="stat">
              <div className="v" style={{ color: "var(--turq)" }}>{s.v}</div>
              <div className="l">{s.k}</div>
            </div>
          ))}
        </div>
        <p className="small">Declaración del fundador / pendiente de validación independiente. “Nivel 4”, si se usa, es clasificación interna de madurez, no estándar certificado.</p>
      </div>

      <div className="card">
        <h4>Demo: flujo de agentes</h4>
        <div className="flow" aria-live="polite">
          {AGENT_STEPS.map((a, i) => (
            <div key={a.who} className={`flow-step ${i === step ? "on pulse" : ""} ${i < step ? "done" : ""}`}>
              <span className="n">{i < step ? "✓" : i + 1}</span>
              <span>
                <strong>{a.who}</strong>
                <br />
                <span className="small">{a.does}</span>
              </span>
            </div>
          ))}
        </div>
        <button type="button" className="btn turq block" onClick={() => setStep(0)} disabled={running}>
          {running ? "Ejecutando demo…" : step >= AGENT_STEPS.length ? "Repetir demo" : "Ejecutar demo"}
        </button>
        <p className="small">Simulación visual. Ningún agente reescribe ni despliega código crítico sin pruebas, autorización, registro, rollback y supervisión.</p>
      </div>

      <div className="card">
        <h4>Arquitectura Rust + ROOT/C++</h4>
        {KIILONOVA_STACK.map((s) => (
          <div key={s.name} className="claim">
            <div className="row" style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <strong>{s.name}</strong>
              <span className={`tag ${s.state === "Experimental" ? "hipotesis" : "fundador"}`}>{s.state}</span>
            </div>
            <span className="small">{s.role}</span>
          </div>
        ))}
        <p className="small">ROOT es el framework científico del ecosistema CERN. CERN no avala, certifica ni participa en Kiilonova.</p>
      </div>
      <button type="button" className="btn primary block" onClick={() => nav.openThesis("22")}>
        Ver Agent Governance (tesis 22)
      </button>
    </Screen>
  );
}

const STATE_KIND = {
  "Declarado en operación": "fundador",
  "Demo simulada": "simulacion",
  Concepto: "propuesta",
  Pendiente: "hipotesis",
} as const;

export function PayMex({ nav }: { readonly nav: NavApi }) {
  return (
    <Screen
      kicker="Economía real"
      title="Pay Mex"
      lead="Infraestructura comercial: abastecimiento, proveedores, importación, pagos coordinados, logística, documentación, distribución y compradores mexicanos."
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/paymex-btc-logotipo-blanco.png" alt="PAYMEX BTC" width={220} height={42} style={{ display: "block", margin: "4px 0 10px" }} />
      <div className="card">
        <h4>Mapa México – China – Vietnam</h4>
        <svg className="svgmap" viewBox="0 0 340 170" role="img" aria-label="Rutas comerciales esquemáticas entre México, China y Vietnam">
          <defs>
            <linearGradient id="rt" x1="0" x2="1">
              <stop offset="0" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#2dd4bf" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="340" height="170" rx="12" fill="#071026" />
          <path d="M60 100 C 140 20, 220 20, 280 60" stroke="url(#rt)" strokeWidth="2" fill="none" strokeDasharray="5 4" />
          <path d="M60 100 C 140 140, 220 140, 270 105" stroke="url(#rt)" strokeWidth="2" fill="none" strokeDasharray="5 4" />
          <circle cx="60" cy="100" r="8" fill="#facc15" />
          <text x="40" y="125" fill="#f8fafc" fontSize="11">México</text>
          <circle cx="280" cy="60" r="7" fill="#38bdf8" />
          <text x="262" y="45" fill="#f8fafc" fontSize="11">China</text>
          <circle cx="270" cy="105" r="7" fill="#2dd4bf" />
          <text x="248" y="128" fill="#f8fafc" fontSize="11">Vietnam</text>
          <text x="120" y="160" fill="#9fb3d1" fontSize="9">Esquema ilustrativo, no a escala</text>
        </svg>
      </div>
      <div className="card">
        <h4>Flujo operativo</h4>
        <div className="chain">
          {PAYMEX_FLOW.map((f, i) => (
            <span key={f} style={{ display: "contents" }}>
              <span>{f}</span>
              {i < PAYMEX_FLOW.length - 1 ? <i>›</i> : null}
            </span>
          ))}
        </div>
      </div>
      <div className="card">
        <h4>Módulos</h4>
        {PAYMEX_MODULES.map((m) => (
          <div key={m.name} className="claim">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center" }}>
              <strong>{m.name}</strong>
              <span className={`tag ${STATE_KIND[m.state]}`}>{m.state}</span>
            </div>
            <span>{m.does}</span>
            <span className="small">{m.note}</span>
          </div>
        ))}
      </div>
      <div className="card">
        <h4>Contexto comercial declarado (no auditado)</h4>
        {FOUNDER_FACTS.map((c) => (
          <ClaimRow key={c.text} claim={c} />
        ))}
      </div>
      <button type="button" className="btn turq block" onClick={() => nav.go("startups")}>
        Ver tesis Pay Mex (13–18)
      </button>
    </Screen>
  );
}
