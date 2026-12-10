"use client";

import { Power, Fan, LockKeyhole } from "lucide-react";

export default function ManualControl({ active, onToggle, disabled }: { active: boolean; onToggle: () => void; disabled: boolean }) {
  return <section className="panel control-section manual-control-panel"><div className="panel-heading"><div><span className="section-kicker">KENDALI AERATOR</span><h2>Kontrol Manual</h2><p>Perintah ON/OFF simulasi untuk unit aerator.</p></div><span className={`table-status ${active ? "good" : "neutral"}`}>{active ? "AKTIF" : "NONAKTIF"}</span></div><div className={`aerator-control-display ${active ? "running" : "stopped"}`}><div className="aerator-visual"><Fan size={38} className={active ? "fan-running" : ""} /></div><div><small>STATUS AERATOR SAAT INI</small><strong>{active ? "Aerator menyala" : "Aerator mati"}</strong><span>{active ? "Unit ditampilkan dalam kondisi aktif." : "Unit ditampilkan dalam kondisi berhenti."}</span></div></div><button className={`power-action ${active ? "turn-off" : "turn-on"}`} onClick={onToggle} disabled={disabled}><Power size={18} />{active ? "Matikan Aerator" : "Nyalakan Aerator"}</button>{disabled ? <p className="inline-note"><LockKeyhole size={13} /> Kontrol manual tidak tersedia saat mode otomatis dipilih.</p> : <p className="inline-note">Perubahan status hanya tersimpan sementara di tampilan browser.</p>}</section>;
}
