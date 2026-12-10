"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ChevronRight, CircleAlert, Info, Search } from "lucide-react";
import type { SystemActivity } from "@/types";
import HistoryDetail from "@/components/history/HistoryDetail";

export default function ActivityHistory({ data }: { data: SystemActivity[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua aktivitas");
  const [selected, setSelected] = useState<SystemActivity | null>(null);
  const filtered = useMemo(() => data.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(query.toLowerCase()) && (category === "Semua aktivitas" || item.category === category)), [data, query, category]);
  const iconFor = (item: SystemActivity) => item.status === "Peringatan" ? <CircleAlert size={17} /> : item.status === "Berhasil" ? <CheckCircle2 size={17} /> : <Info size={17} />;
  return <><div className="table-toolbar"><label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari aktivitas..." /></label><select className="filter-select" value={category} onChange={(event) => setCategory(event.target.value)}><option>Semua aktivitas</option><option>Aerator</option><option>Sensor</option><option>Sistem</option><option>Konfigurasi</option></select></div><div className="activity-list">{filtered.map((item) => <button className="activity-item" key={item.id} onClick={() => setSelected(item)}><span className={`activity-symbol ${item.status.toLowerCase()}`}>{iconFor(item)}</span><span className="activity-main"><strong>{item.title}</strong><small>{item.description}</small><em>{item.category} · {new Date(item.timestamp).toLocaleDateString("id-ID", { day: "2-digit", month: "short" })} {new Date(item.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB</em></span><span className={`table-status ${item.status === "Berhasil" ? "good" : item.status === "Peringatan" ? "bad" : "neutral"}`}>{item.status}</span><ChevronRight size={17} className="muted-icon" /></button>)}{filtered.length === 0 && <div className="table-empty">Tidak ada aktivitas yang sesuai.</div>}</div><div className="table-footer"><span>Menampilkan {filtered.length} dari {data.length} aktivitas simulasi</span><span>Pilih aktivitas untuk melihat detail</span></div><HistoryDetail item={selected} onClose={() => setSelected(null)} /></>;
}
