"use client";

import { useState } from "react";
import { Activity, ChevronDown } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartData } from "@/data/dummy-data";
import type { WaterParameter } from "@/types";

const parameterOptions: { value: WaterParameter; label: string; unit: string; color: string }[] = [
  { value: "do", label: "Dissolved Oxygen", unit: "mg/L", color: "#2d8c91" },
  { value: "temperature", label: "Suhu Air", unit: "°C", color: "#d18a48" },
  { value: "ph", label: "pH", unit: "pH", color: "#8874bd" },
];

export default function MainMonitoringChart() {
  const [parameter, setParameter] = useState<WaterParameter>("do");
  const [period, setPeriod] = useState("24 jam terakhir");
  const selected = parameterOptions.find((item) => item.value === parameter)!;

  return (
    <section className="panel chart-panel">
      <div className="panel-heading chart-heading"><div><span className="section-kicker">PEMANTAUAN BERKALA</span><h2>Tren Parameter Air</h2><p>Pilih parameter untuk melihat perubahan nilainya.</p></div><div className="chart-controls"><label className="select-wrap"><select value={parameter} onChange={(event) => setParameter(event.target.value as WaterParameter)} aria-label="Pilih parameter grafik">{parameterOptions.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select><ChevronDown size={15} /></label><label className="select-wrap period-select"><select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Pilih rentang waktu"><option>24 jam terakhir</option><option>7 hari terakhir</option><option>30 hari terakhir</option></select><ChevronDown size={15} /></label></div></div>
      <div className="chart-summary"><div><span className="chart-current-label">NILAI TERAKHIR</span><strong>{chartData[chartData.length - 1][parameter]} <small>{selected.unit}</small></strong></div><span className="chart-legend"><i style={{ background: selected.color }} />{selected.label}</span></div>
      <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}><CartesianGrid stroke="#edf0f2" vertical={false} strokeDasharray="4 5" /><XAxis dataKey="time" tick={{ fill: "#8a969e", fontSize: 11 }} tickLine={false} axisLine={false} minTickGap={24} /><YAxis tick={{ fill: "#8a969e", fontSize: 11 }} tickLine={false} axisLine={false} domain={["auto", "auto"]} /><Tooltip contentStyle={{ border: "1px solid #e8edef", borderRadius: 12, boxShadow: "0 8px 24px #19343d12", fontSize: 12 }} formatter={(value) => [`${value} ${selected.unit}`, selected.label]} /><Line type="monotone" dataKey={parameter} stroke={selected.color} strokeWidth={2.7} dot={{ r: 3, fill: "#fff", stroke: selected.color, strokeWidth: 2 }} activeDot={{ r: 5, strokeWidth: 0 }} /></LineChart></ResponsiveContainer></div>
      <div className="chart-footnote"><Activity size={14} /><span>Menampilkan data contoh untuk rentang {period.toLowerCase()}.</span></div>
    </section>
  );
}
