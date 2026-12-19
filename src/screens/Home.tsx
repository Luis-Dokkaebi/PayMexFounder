"use client";
import { COPY_CENTRAL, LAYERS, THESIS_CENTRAL } from "@/data/content";
import type { NavApi } from "@/components/nav";

export function Home({ nav }: { readonly nav: NavApi }) {
  return (
    <section aria-labelledby="home-title">
      <div className="kicker">Autonomous Finance & Trade Venture Studio</div>
      <h2 id="home-title" className="screen-title" style={{ fontSize: 30 }}>
        Gerardo, vamos al grano
      </h2>
      <p className="lead">Una infraestructura. Dos mercados. 22 oportunidades de negocio.</p>

      <div className="grid3">
        <button type="button" className="card tight" style={{ cursor: "pointer", textAlign: "left" }} onClick={() => nav.go("gerardo")}>
          <div className="wordmark b" style={{ fontSize: 10, display: "inline-block" }}>BITINVESTMENT</div>
          <p className="small">Socio potencial de validación financiera.</p>
        </button>
        <button type="button" className="card tight" style={{ cursor: "pointer", textAlign: "left" }} onClick={() => nav.go("kiilonova")}>
          <div className="wordmark k" style={{ fontSize: 10, display: "inline-block" }}>KIILONOVA</div>
          <p className="small">Agentes, motor semántico y gobernanza.</p>
        </button>
        <button type="button" className="card tight" style={{ cursor: "pointer", textAlign: "left" }} onClick={() => nav.go("paymex")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/paymex-btc-icon-blanco.png" alt="PAY MEX" width={21} height={28} style={{ height: 28, width: "auto" }} />
          <p className="small">Comercio real México–China–Vietnam.</p>
        </button>
      </div>

      <button type="button" className="btn primary block" onClick={() => nav.openThesis("01")}>
        Ver tesis de inversión
      </button>
      <button type="button" className="btn turq block" onClick={() => nav.go("startups")}>
        Explorar 22 startups
      </button>
      <button type="button" className="btn yellow block" onClick={() => nav.go("committee")}>
        Simular comité de inversión
      </button>
      <button type="button" className="btn block" onClick={nav.openMeeting}>
        Preparar reunión con Gerardo
      </button>

      <div className="card">
        <h4>Sin vender humo</h4>
        <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: 0 }}>{COPY_CENTRAL}</p>
      </div>

      <div className="card">
        <h4>Tesis central</h4>
        <p style={{ fontSize: 13.5, lineHeight: 1.55, margin: "0 0 8px" }}>{THESIS_CENTRAL}</p>
        {LAYERS.map((l) => (
          <div key={l.name} className="claim">
            <strong style={{ fontSize: 12.5 }}>{l.name}</strong>
            <span className="small">{l.items}</span>
          </div>
        ))}
      </div>

      <div className="card">
        <h4>En 5 minutos</h4>
        <ul className="dots">
          <li>Qué hace BitInvestment según evidencia pública → <button type="button" className="btn sm" onClick={() => nav.go("gerardo")}>Ver</button></li>
          <li>Qué hacen Kiilonova y Pay Mex → <button type="button" className="btn sm" onClick={() => nav.go("kiilonova")}>Ver</button></li>
          <li>Dolores potenciales, sin asumirlos → <button type="button" className="btn sm" onClick={() => nav.go("pains")}>Ver</button></li>
          <li>Qué evidencia falta para decidir → <button type="button" className="btn sm" onClick={() => nav.go("sources")}>Ver</button></li>
        </ul>
        <p className="small">Primero lo probamos; después lo escalamos.</p>
      </div>
    </section>
  );
}
