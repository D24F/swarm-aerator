"use client";

import { useState } from "react";
import { Activity, Database } from "lucide-react";
import MeasurementHistory from "@/components/history/MeasurementHistory";
import ActivityHistory from "@/components/history/ActivityHistory";
import type { Measurement, SystemActivity } from "@/types";

export default function HistoryTabs({ measurements, activities }: { measurements: Measurement[]; activities: SystemActivity[] }) {
  const [tab, setTab] = useState<"measurements" | "activities">("measurements");
  const downloadCsv = () => {
    const rows = tab === "measurements" ? measurements.map((item) => [item.id, item.timestamp, item.do, item.temperature, item.ph, item.waterQuality, item.validity]) : activities.map((item) => [item.id, item.timestamp, item.title, item.description, item.category, item.status]);
    const headers = tab === "measurements" ? ["ID", "Waktu", "DO (mg/L)", "Suhu (C)", "pH", "Kualitas Air", "Validitas"] : ["ID", "Waktu", "Aktivitas", "Keterangan", "Kategori", "Status"];
    const csv = [headers, ...rows].map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = tab === "measurements" ? "riwayat-pengukuran-swarm.csv" : "riwayat-aktivitas-swarm.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return <section className="panel history-panel"><div className="history-panel-heading"><div className="history-tabs"><button className={tab === "measurements" ? "selected" : ""} onClick={() => setTab("measurements")}><Database size={16} />Pengukuran <span>{measurements.length}</span></button><button className={tab === "activities" ? "selected" : ""} onClick={() => setTab("activities")}><Activity size={16} />Aktivitas Sistem <span>{activities.length}</span></button></div><button className="button button-outline export-button" onClick={downloadCsv}>Unduh CSV</button></div>{tab === "measurements" ? <MeasurementHistory data={measurements} /> : <ActivityHistory data={activities} />}</section>;
}
