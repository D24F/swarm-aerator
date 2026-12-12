"use client";

import { useMemo, useState } from "react";
import { AppShell } from "../../components/app-shell";
import { measurementHistory, activityHistory } from "../../lib/mock-data";

type Tab = "measurement" | "activity";

export default function HistoryPage() {
  const [tab, setTab] = useState<Tab>("measurement");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  const rows = useMemo(() => {
    const source = tab === "measurement" ? measurementHistory : activityHistory;
    const normalized = query.toLowerCase();
    return source.filter((row) => Object.values(row).join(" ").toLowerCase().includes(normalized));
  }, [tab, query]);

  function exportCsv() {
    const source = tab === "measurement" ? measurementHistory : activityHistory;
    const headers = Object.keys(source[0] ?? {});
    const csv = [headers.join(","), ...source.map((row) => headers.map((key) => `"${String((row as Record<string, unknown>)[key] ?? "").replaceAll('"', '""')}"`).join(","))].join("\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = tab === "measurement" ? "riwayat-pengukuran.csv" : "riwayat-aktivitas.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  const selectedRow = rows.find((row) => row.id === selected);

  return (
    <AppShell active="history" title="Riwayat" subtitle="Telusuri rekaman pengukuran dan aktivitas sistem">
      <div className="history-toolbar">
        <div className="tabs">
          <button className={tab === "measurement" ? "active" : ""} onClick={() => { setTab("measurement"); setSelected(null); }}>Riwayat Pengukuran</button>
          <button className={tab === "activity" ? "active" : ""} onClick={() => { setTab("activity"); setSelected(null); }}>Aktivitas Sistem</button>
        </div>
        <button className="button button-secondary" onClick={exportCsv}><DownloadIcon /> Ekspor CSV</button>
      </div>

      <div className="panel history-panel">
        <div className="table-toolbar">
          <div><h2>{tab === "measurement" ? "Data Pengukuran" : "Log Aktivitas"}</h2><p>{rows.length} catatan ditampilkan · Data contoh</p></div>
          <div className="search-box"><SearchIcon /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari catatan..." /></div>
        </div>

        {tab === "measurement" ? (
          <div className="table-scroll"><table><thead><tr><th>Waktu</th><th>DO</th><th>Suhu</th><th>pH</th><th>Kualitas Air</th><th>Status</th><th /></tr></thead>
            <tbody>{rows.map((raw) => { const row = raw as typeof measurementHistory[number]; return <tr key={row.id} className="clickable-row" onClick={() => setSelected(row.id)}><td className="time-cell">{row.time}</td><td>{row.do} <small>mg/L</small></td><td>{row.temperature} <small>°C</small></td><td>{row.ph}</td><td><span className={`quality-tag ${row.qualityClass}`}>{row.quality}</span></td><td><span className="status-pill status-ok"><span /> Valid</span></td><td><span className="row-arrow">›</span></td></tr>; })}</tbody>
          </table></div>
        ) : (
          <div className="table-scroll"><table><thead><tr><th>Waktu</th><th>Jenis Aktivitas</th><th>Perangkat</th><th>Deskripsi</th><th>Status</th><th /></tr></thead>
            <tbody>{rows.map((raw) => { const row = raw as typeof activityHistory[number]; return <tr key={row.id} className="clickable-row" onClick={() => setSelected(row.id)}><td className="time-cell">{row.time}</td><td><strong>{row.type}</strong></td><td>{row.device}</td><td>{row.description}</td><td><span className={`quality-tag ${row.stateClass}`}>{row.state}</span></td><td><span className="row-arrow">›</span></td></tr>; })}</tbody>
          </table></div>
        )}
        {rows.length === 0 && <div className="empty-state">Tidak ada catatan yang cocok dengan pencarian.</div>}
        <div className="table-footer">Menampilkan data simulasi. Klik salah satu baris untuk melihat detail.</div>
      </div>

      {selectedRow && <div className="modal-backdrop" onClick={() => setSelected(null)}><section className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-heading"><div><span className="eyebrow">DETAIL CATATAN</span><h2>{tab === "measurement" ? "Detail Pengukuran" : "Detail Aktivitas"}</h2></div><button className="icon-button" onClick={() => setSelected(null)} aria-label="Tutup">×</button></div>
        <div className="detail-list">{Object.entries(selectedRow).filter(([key]) => key !== "id" && key !== "qualityClass" && key !== "stateClass").map(([key, value]) => <div className="detail-item" key={key}><span>{key.replace(/([A-Z])/g, " $1")}</span><strong>{String(value)}</strong></div>)}</div>
        <button className="button button-primary full-button" onClick={() => setSelected(null)}>Tutup detail</button>
      </section></div>}
      <p className="disclaimer"><span className="info-icon">i</span> Riwayat saat ini berasal dari dataset contoh dan belum tersimpan ke database.</p>
    </AppShell>
  );
}

function DownloadIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 18v3h16v-3" /></svg>; }
function SearchIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>; }
