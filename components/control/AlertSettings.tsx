"use client";

import { useState } from "react";
import { BellRing, Radio, ShieldAlert } from "lucide-react";

const initialOptions = [
  { id: "threshold", title: "Parameter melewati ambang batas", description: "Peringatan saat DO, suhu, atau pH berada di luar rentang konfigurasi.", icon: ShieldAlert },
  { id: "disconnect", title: "Perangkat terputus", description: "Peringatan ketika node sensor atau node aerator tidak terhubung.", icon: Radio },
  { id: "invalid", title: "Data sensor tidak valid", description: "Peringatan ketika data tidak lolos pemeriksaan validitas.", icon: BellRing },
];

export default function AlertSettings() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({ threshold: true, disconnect: true, invalid: true });
  return <section className="panel control-section"><div className="panel-heading"><div><span className="section-kicker">NOTIFIKASI</span><h2>Pengaturan Peringatan</h2><p>Pilih kondisi yang perlu ditampilkan sebagai peringatan.</p></div></div><div className="alert-settings-list">{initialOptions.map(({ id, title, description, icon: Icon }) => <div className="alert-setting-row" key={id}><span className="alert-setting-icon"><Icon size={17} /></span><div className="alert-setting-copy"><strong>{title}</strong><small>{description}</small></div><button className={`toggle-switch ${enabled[id] ? "on" : ""}`} role="switch" aria-checked={enabled[id]} aria-label={title} onClick={() => setEnabled((current) => ({ ...current, [id]: !current[id] }))}><span /></button></div>)}</div><p className="inline-note">Pengaturan ini hanya mengubah status opsi pada tampilan. Pengiriman notifikasi belum diimplementasikan.</p></section>;
}
