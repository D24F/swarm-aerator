"use client";

import { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import type { Measurement } from "@/types";
import HistoryDetail from "@/components/history/HistoryDetail";

export default function MeasurementHistory({ data }: { data: Measurement[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua status");
  const [selected, setSelected] = useState<Measurement | null>(null);
  const filtered = useMemo(() => data.filter((item) => {
    const matchesQuery = `${item.id} ${item.waterQuality} ${item.do} ${item.temperature} ${item.ph}`.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === "Semua status" || item.waterQuality === filter;
    return matchesQuery && matchesFilter;
  }), [data, query, filter]);

  return <><div className="table-toolbar"><label className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari ID atau nilai parameter..." /></label><select className="filter-select" value={filter} onChange={(event) => setFilter(event.target.value)}><option>Semua status</option><option>Baik</option><option>Kurang</option><option>Buruk</option></select></div><div className="table-scroll"><table className="data-table"><thead><tr><th>WAKTU PENGUKURAN</th><th>DO</th><th>SUHU</th><th>pH</th><th>KUALITAS AIR</th><th>VALIDITAS</th><th /></tr></thead><tbody>{filtered.map((item) => <tr key={item.id} onClick={() => setSelected(item)} className="clickable-row"><td><strong>{new Date(item.timestamp).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}</strong><small>{new Date(item.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })} WIB</small></td><td>{item.do} <small>mg/L</small></td><td>{item.temperature} <small>°C</small></td><td>{item.ph}</td><td><span className={`table-status ${item.waterQuality === "Baik" ? "good" : item.waterQuality === "Buruk" ? "bad" : "warning"}`}>{item.waterQuality}</span></td><td><span className="validity-label">{item.validity}</span></td><td><ChevronRight size={17} className="muted-icon" /></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="table-empty">Tidak ada data yang sesuai dengan pencarian.</div>}</div><div className="table-footer"><span>Menampilkan {filtered.length} dari {data.length} data simulasi</span><span>Klik baris untuk melihat detail</span></div><HistoryDetail item={selected} onClose={() => setSelected(null)} /></>;
}
