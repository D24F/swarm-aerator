"use client";

import { Bot, Hand } from "lucide-react";

export type OperationModeValue = "manual" | "automatic";

export default function OperationMode({ mode, onChange, showAutomatic = true }: { mode: OperationModeValue; onChange: (mode: OperationModeValue) => void; showAutomatic?: boolean }) {
  return <section className="panel control-section"><div className="panel-heading"><div><span className="section-kicker">PENGOPERASIAN</span><h2>Mode Operasi</h2><p>Pilih cara pengoperasian aerator.</p></div><span className="mode-current">{mode === "manual" ? "MANUAL" : "OTOMATIS"}</span></div><div className={`mode-choice-grid ${showAutomatic ? "" : "single"}`}><button className={`mode-choice ${mode === "manual" ? "chosen" : ""}`} onClick={() => onChange("manual")}><span><Hand size={19} /></span><div><strong>Manual</strong><small>Operator mengatur ON/OFF aerator.</small></div>{mode === "manual" && <i className="mode-check" />}</button>{showAutomatic && <button className={`mode-choice ${mode === "automatic" ? "chosen" : ""}`} onClick={() => onChange("automatic")}><span><Bot size={19} /></span><div><strong>Otomatis</strong><small>Mode otomatis disiapkan sebagai opsi konfigurasi.</small></div>{mode === "automatic" && <i className="mode-check" />}</button>}</div><p className="inline-note">Mode otomatis pada prototipe ini hanya simulasi antarmuka. Belum terhubung ke algoritma pengendali perangkat.</p></section>;
}
