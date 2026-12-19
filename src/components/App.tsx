"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BOTTOM, SCREEN_TITLES, type DetailTab, type NavApi, type ScreenId } from "./nav";
import { Modal } from "./ui";
import { SidePanel } from "./SidePanel";
import { Home } from "@/screens/Home";
import { Gerardo, Kiilonova, PayMex } from "@/screens/Parties";
import { Pains } from "@/screens/Pains";
import { Startups } from "@/screens/Startups";
import { StartupDetail } from "@/screens/StartupDetail";
import { Committee } from "@/screens/Committee";
import { DataRoom, Metrics, More, Roadmap, Sources } from "@/screens/Plan";
import { THESES } from "@/data/theses";
import { downloadText, meetingAgenda } from "@/lib/export";

const BOTTOM_PARENT: Partial<Record<ScreenId, ScreenId>> = {
  detail: "startups",
  gerardo: "more",
  kiilonova: "more",
  paymex: "more",
  pains: "more",
  metrics: "more",
  dataroom: "more",
  sources: "more",
};

export function App() {
  const [screen, setScreen] = useState<ScreenId>("home");
  const [thesisId, setThesisId] = useState("01");
  const [tab, setTab] = useState<DetailTab>("tesis");
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [meeting, setMeeting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [screen, thesisId, tab]);

  useEffect(() => {
    if (toast === null) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const go = useCallback(
    (s: ScreenId) => {
      setHistory((h) => (s === screen ? h : [...h.slice(-20), screen]));
      setScreen(s);
    },
    [screen],
  );

  const nav: NavApi = useMemo(
    () => ({
      go,
      openThesis: (id: string, t: DetailTab = "tesis") => {
        setThesisId(id);
        setTab(t);
        go("detail");
      },
      openMeeting: () => setMeeting(true),
      notify: (m: string) => setToast(m),
    }),
    [go],
  );

  const back = (): void => {
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setScreen(prev ?? "home");
  };

  const active = BOTTOM_PARENT[screen] ?? screen;

  return (
    <main className="stage">
      <div className="phone" aria-label="Aplicación BITINVESTMENT × KIILONOVA × PAY MEX">
        <div className="phone-screen">
          <div className="notch" aria-hidden="true" />
          <div className="statusbar" aria-hidden="true">
            <span>9:41</span>
            <span>5G ▮▮▮</span>
          </div>
          <header className="appbar">
            {screen !== "home" ? (
              <button type="button" className="icon-btn" onClick={back} aria-label="Regresar">
                ‹
              </button>
            ) : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/paymex-btc-icon-blanco.png" alt="PAYMEX BTC" width={15} height={20} />
            <span className="title">{screen === "home" ? "BITINVESTMENT × KIILONOVA × PAY MEX" : SCREEN_TITLES[screen]}</span>
            <button type="button" className="icon-btn" onClick={() => setMeeting(true)} aria-label="Preparar reunión con Gerardo">
              ✎
            </button>
          </header>
          <div className="disclaimer-bar" role="note">
            Propuesta de colaboración — no es una oferta de inversión vinculante
          </div>
          <div className="scroll" ref={scrollRef}>
            {screen === "home" ? <Home nav={nav} /> : null}
            {screen === "gerardo" ? <Gerardo nav={nav} /> : null}
            {screen === "kiilonova" ? <Kiilonova nav={nav} /> : null}
            {screen === "paymex" ? <PayMex nav={nav} /> : null}
            {screen === "pains" ? <Pains /> : null}
            {screen === "startups" ? <Startups nav={nav} /> : null}
            {screen === "detail" ? <StartupDetail id={thesisId} tab={tab} onTab={setTab} nav={nav} /> : null}
            {screen === "committee" ? <Committee nav={nav} /> : null}
            {screen === "roadmap" ? <Roadmap nav={nav} /> : null}
            {screen === "dataroom" ? <DataRoom /> : null}
            {screen === "sources" ? <Sources /> : null}
            {screen === "metrics" ? <Metrics /> : null}
            {screen === "more" ? <More nav={nav} /> : null}
          </div>
          <nav className="bottomnav" aria-label="Navegación principal">
            {BOTTOM.map((b) => (
              <button key={b.id} type="button" aria-current={active === b.id ? "page" : undefined} onClick={() => go(b.id)}>
                <span className="ico" aria-hidden="true">{b.ico}</span>
                {b.label}
              </button>
            ))}
          </nav>
          {toast ? <div className="toast" role="status">{toast}</div> : null}
          {meeting ? <MeetingModal onClose={() => setMeeting(false)} notify={setToast} /> : null}
        </div>
      </div>
      <SidePanel nav={nav} />
    </main>
  );
}

function MeetingModal({ onClose, notify }: { readonly onClose: () => void; readonly notify: (m: string) => void }) {
  const [picked, setPicked] = useState<readonly string[]>(["01", "02", "22"]);
  const selected = THESES.filter((t) => picked.includes(t.id));
  const text = meetingAgenda(selected);
  const toggle = (id: string): void => setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);

  return (
    <Modal title="Preparar reunión con Gerardo" onClose={onClose}>
      <p className="small">Elige las tesis a discutir. La agenda se genera en este dispositivo; no se envía ningún correo.</p>
      <div className="chips">
        {THESES.map((t) => (
          <button key={t.id} type="button" className="chip" aria-pressed={picked.includes(t.id)} onClick={() => toggle(t.id)} title={t.name}>
            {t.id}
          </button>
        ))}
      </div>
      <pre>{text}</pre>
      <div className="grid2">
        <button
          type="button"
          className="btn primary"
          onClick={() => notify(downloadText("agenda-reunion-gerardo.txt", text) ? "Agenda descargada (TXT local)" : "No se pudo descargar")}
        >
          Descargar TXT
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => {
            navigator.clipboard
              .writeText(text)
              .then(() => notify("Agenda copiada al portapapeles"))
              .catch(() => notify("No se pudo copiar; usa Descargar TXT"));
          }}
        >
          Copiar
        </button>
      </div>
    </Modal>
  );
}
