"use client";

import { useMemo, useState } from "react";
import { AppShell } from "../components/app-shell";
import { MetricCard } from "../components/metric-card";
import { QualityCard } from "../components/quality-card";
import { SensorChart } from "../components/sensor-chart";
import { StatusCard } from "../components/status-card";
import { AlertPanel } from "../components/alert-panel";
import { initialReadings, sensorHistory } from "../lib/mock-data";

export default function DashboardPage() {
  const [parameter, setParameter] = useState<"do" | "temperature" | "ph">("do");
  const [readings, setReadings] = useState(initialReadings);

  const lastUpdated = useMemo(
    () => new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    []
  );

  function simulateRefresh() {
    setReadings((current) => ({
      do: +(current.do + (Math.random() - 0.5) * 0.25).toFixed(1),
      temperature: +(current.temperature + (Math.random() - 0.5) * 0.3).toFixed(1),
      ph: +(current.ph + (Math.random() - 0.5) * 0.08).toFixed(1),
    }));
  }

  return (
    <AppShell active="dashboard" title="Dashboard Monitoring" subtitle="Ringkasan kondisi perairan dan perangkat USV">
      <div className="dashboard-toolbar">
        <div className="live-indicator"><span className="pulse-dot" /> Data simulasi <span className="muted">• Pembaruan terakhir {lastUpdated}</span></div>
        <button className="button button-secondary" onClick={simulateRefresh}>
          <RefreshIcon /> Simulasikan pembaruan
        </button>
      </div>

      <section className="dashboard-grid dashboard-top-grid">
        <QualityCard />
        <div className="metric-grid">
          <MetricCard label="Dissolved Oxygen (DO)" value={readings.do.toFixed(1)} unit="mg/L" status="Normal" icon="droplet" detail="Oksigen terlarut" />
          <MetricCard label="Suhu Air" value={readings.temperature.toFixed(1)} unit="°C" status="Normal" icon="thermometer" detail="Temperatur perairan" />
          <MetricCard label="pH Air" value={readings.ph.toFixed(1)} unit="pH" status="Normal" icon="activity" detail="Derajat keasaman" />
        </div>
      </section>

      <section className="panel chart-panel">
        <div className="section-heading">
          <div>
            <h2>Tren Parameter Air</h2>
            <p>Perubahan pembacaan sensor dalam periode terakhir</p>
          </div>
          <div className="segmented-control" aria-label="Pilih parameter grafik">
            <button className={parameter === "do" ? "selected" : ""} onClick={() => setParameter("do")}>DO</button>
            <button className={parameter === "temperature" ? "selected" : ""} onClick={() => setParameter("temperature")}>Suhu</button>
            <button className={parameter === "ph" ? "selected" : ""} onClick={() => setParameter("ph")}>pH</button>
          </div>
        </div>
        <SensorChart data={sensorHistory} parameter={parameter} />
      </section>

      <section className="dashboard-grid lower-grid">
        <div className="panel">
          <div className="section-heading">
            <div><h2>Status Perangkat</h2><p>Kondisi koneksi node pada sistem</p></div>
            <span className="status-pill status-ok"><span /> Sistem aktif</span>
          </div>
          <div className="device-status-list">
            <StatusCard name="Node Sensor" description="Pengiriman data sensor" status="Terhubung" updated="Baru saja" icon="radio" />
            <StatusCard name="Node Aerator" description="Komunikasi perangkat aerator" status="Terhubung" updated="1 menit lalu" icon="cpu" />
            <StatusCard name="Aerator" description="Kondisi aktuator" status="Mati" updated="5 menit lalu" icon="fan" neutral />
          </div>
        </div>
        <AlertPanel />
      </section>
      <p className="disclaimer"><span className="info-icon">i</span> Tampilan ini menggunakan data simulasi untuk pengembangan frontend, bukan pembacaan sensor aktual.</p>
    </AppShell>
  );
}

function RefreshIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3" /></svg>;
}
