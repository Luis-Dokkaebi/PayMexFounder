"use client";
import type { NavApi } from "./nav";
import { THESIS_CENTRAL } from "@/data/content";

export function SidePanel({ nav }: { readonly nav: NavApi }) {
  return (
    <aside className="side" aria-label="Explicación ejecutiva">
      <div className="brandrow">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/paymex-btc-logotipo-blanco.png" alt="PAYMEX BTC" width={180} height={34} />
        <span className="wordmark k">KIILONOVA</span>
        <span className="wordmark b">BITINVESTMENT</span>
      </div>
      <div className="kicker">Autonomous Finance & Trade Venture Studio</div>
      <h1>
        Aquí está el problema, aquí está la solución <span>y aquí está cómo cobra.</span>
      </h1>
      <p>{THESIS_CENTRAL}</p>
      <div className="quicklinks">
        <button type="button" className="btn sm primary" onClick={() => nav.go("startups")}>22 tesis</button>
        <button type="button" className="btn sm turq" onClick={() => nav.go("committee")}>Comité</button>
        <button type="button" className="btn sm" onClick={() => nav.go("roadmap")}>Piloto 90 días</button>
        <button type="button" className="btn sm" onClick={() => nav.go("sources")}>Fuentes</button>
        <button type="button" className="btn sm yellow" onClick={nav.openMeeting}>Preparar reunión</button>
      </div>
      <p className="small">
        Cómo leer esta app: cada dato lleva su etiqueta — hecho público verificado, información del fundador, hipótesis comercial, propuesta o simulación.
        Las métricas son DEMO / NO SON RESULTADOS REALES. Propuesta de colaboración, no una oferta de inversión vinculante.
      </p>
      <p className="small">KIILONOVA y BITINVESTMENT aparecen como marca textual. Logotipo PAYMEX BTC proporcionado por el fundador.</p>
    </aside>
  );
}
