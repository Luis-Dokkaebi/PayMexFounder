"use client";
import type { ReactNode } from "react";
import type { Evidence } from "@/data/types";
import { EVIDENCE_LABEL, type Claim } from "@/data/content";

export function Tag({ kind }: { readonly kind: Evidence }) {
  return <span className={`tag ${kind}`}>{EVIDENCE_LABEL[kind]}</span>;
}

export function ClaimRow({ claim }: { readonly claim: Claim }) {
  return (
    <div className="claim">
      <Tag kind={claim.kind} />
      <span>
        {claim.text}
        {claim.src ? <span className="small"> · Fuente: {claim.src}</span> : null}
      </span>
    </div>
  );
}

interface ScreenProps {
  readonly kicker?: string;
  readonly title: string;
  readonly lead?: string;
  readonly children: ReactNode;
}

export function Screen({ kicker, title, lead, children }: ScreenProps) {
  return (
    <section aria-labelledby="screen-title">
      {kicker ? <div className="kicker">{kicker}</div> : null}
      <h2 id="screen-title" className="screen-title">
        {title}
      </h2>
      {lead ? <p className="lead">{lead}</p> : null}
      {children}
    </section>
  );
}

export function DemoNote({ text = "DEMO / NO SON RESULTADOS REALES" }: { readonly text?: string }) {
  return (
    <p className="small" role="note">
      <span className="tag simulacion">{text}</span>
    </p>
  );
}

interface NumFieldProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (v: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
}

export function NumField({ label, value, onChange, min = 0, max, step = 1 }: NumFieldProps) {
  return (
    <label className="field">
      {label}
      <input
        type="number"
        inputMode="decimal"
        value={Number.isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (!Number.isFinite(n)) return;
          const lo = Math.max(min, n);
          onChange(max === undefined ? lo : Math.min(max, lo));
        }}
      />
    </label>
  );
}

export function Stat({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="stat">
      <div className="v">{value}</div>
      <div className="l">{label}</div>
    </div>
  );
}

interface ModalProps {
  readonly title: string;
  readonly onClose: () => void;
  readonly children: ReactNode;
}

export function Modal({ title, onClose, children }: ModalProps) {
  return (
    <div className="modal-back" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
