"use client";

import { useState } from "react";
import { AppShell } from "../../components/app-shell";
import { StatusCard } from "../../components/status-card";

export default function ControlPage() {
  const [mode, setMode] = useState<"manual" | "automatic">("manual");
  const [aeratorOn, setAeratorOn] = useState(false);
  const [thresholds, setThresholds] = useState({ do: "5.0", temperature: "32", phMin: "6.5", phMax: "8.5" });
  const [saved, setSaved] = useState(false);
  const [alerts, setAlerts] = useState({ parameter: true, disconnected: true, invalid: true });

  function updateThreshold(key: keyof typeof thresholds, value: string) {
    setThresholds((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  return (
    <AppShell active="control" title="Kontrol & Pengaturan" subtitle="Pantau perangkat dan kelola pengaturan sistem">
      <div className="control-grid">
        <section className="panel control-main-panel">
          <div className="section-heading"><div><h2>Kontrol Aerator</h2><p>Pengoperasian aktuator melalui antarmuka simulasi</p></div><span className={`status-pill ${aeratorOn ? "status-ok" : "status-neutral"}`}><span />{aeratorOn ? "Aerator aktif" : "Aerator mati"}</span></div>
          <div className="mode-switch">
            <div><strong>Mode Operasi</strong><p>Pilih cara pengoperasian aerator</p></div>
            <div className="segmented-control"><button className={mode === "manual" ? "selected" : ""} onClick={() => setMode("manual")}>Manual</button><button className={mode === "automatic" ? "selected" : ""} onClick={() => setMode("automatic")}>Automatic</button></div>
          </div>
          <div className={`aerator-control-visual ${aeratorOn ? "is-on" : ""}`}>
            <div className="fan-symbol"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="5" /><path d="M32 27C17 8 9 22 25 31M37 32c20-15 7-25-4-7M32 37c15 20 25 7 7-4M27 32C7 47 20 57 31 39" /></svg></div>
            <span className="eyebrow">STATUS AERATOR</span>
            <h3>{aeratorOn ? "Sedang Beroperasi" : "Tidak Beroperasi"}</h3>
            <p>{mode === "manual" ? "Kontrol manual dipilih" : "Mode otomatis (simulasi) dipilih"}</p>
            <button className={`button ${aeratorOn ? "button-danger" : "button-primary"} aerator-toggle`} onClick={() => setAeratorOn((value) => !value)} disabled={mode === "automatic"}>
              {aeratorOn ? "Matikan Aerator" : "Nyalakan Aerator"}
            </button>
            {mode === "automatic" && <small className="inline-note">Tombol manual dinonaktifkan saat mode Automatic dipilih.</small>}
          </div>
          <p className="disclaimer"><span className="info-icon">i</span> Perubahan status hanya simulasi di browser dan tidak mengirim perintah ke perangkat.</p>
        </section>

        <section className="panel">
          <div className="section-heading"><div><h2>Status Koneksi</h2><p>Kondisi komunikasi perangkat</p></div></div>
          <div className="device-status-list compact-status">
            <StatusCard name="Node Sensor" description="Sensor DO, suhu, dan pH" status="Terhubung" updated="Online" icon="radio" />
            <StatusCard name="Node Aerator" description="Pengendali aktuator" status="Terhubung" updated="Online" icon="cpu" />
            <StatusCard name="Gamepad" description="Kontrol gerak USV" status="Belum diverifikasi" updated="Status demo" icon="gamepad" neutral />
          </div>
          <p className="small-note">Status gamepad hanya placeholder informasi. Kontrol gerak USV tidak dilakukan melalui halaman web ini.</p>
        </section>

        <section className="panel">
          <div className="section-heading"><div><h2>Ambang Parameter</h2><p>Contoh batas untuk pemantauan dan peringatan</p></div><span className="mini-label">SIMULASI</span></div>
          <div className="threshold-form">
            <label>DO minimum <span>mg/L</span><input type="number" step="0.1" value={thresholds.do} onChange={(e) => updateThreshold("do", e.target.value)} /></label>
            <label>Suhu maksimum <span>°C</span><input type="number" step="0.1" value={thresholds.temperature} onChange={(e) => updateThreshold("temperature", e.target.value)} /></label>
            <label>pH minimum <span>pH</span><input type="number" step="0.1" value={thresholds.phMin} onChange={(e) => updateThreshold("phMin", e.target.value)} /></label>
            <label>pH maksimum <span>pH</span><input type="number" step="0.1" value={thresholds.phMax} onChange={(e) => updateThreshold("phMax", e.target.value)} /></label>
          </div>
          <div className="reference-note"><strong>Referensi awal (perlu validasi)</strong><p>Contoh rentang ilustratif: DO 5–8 mg/L, suhu 25–32 °C, pH 6,5–8,5. Sesuaikan dengan komoditas budidaya dan keputusan tim.</p></div>
          <div className="panel-actions"><span className={saved ? "save-success" : "small-note"}>{saved ? "Pengaturan tersimpan di sesi ini." : "Belum tersimpan"}</span><button className="button button-primary" onClick={() => setSaved(true)}>Simpan pengaturan</button></div>
        </section>

        <section className="panel">
          <div className="section-heading"><div><h2>Pengaturan Notifikasi</h2><p>Pilih kondisi yang memunculkan peringatan</p></div></div>
          <div className="alert-settings">
            <label className="toggle-row"><span><strong>Parameter melewati ambang</strong><small>DO, suhu, atau pH di luar batas</small></span><input type="checkbox" checked={alerts.parameter} onChange={(e) => setAlerts({ ...alerts, parameter: e.target.checked })} /></label>
            <label className="toggle-row"><span><strong>Perangkat terputus</strong><small>Node sensor atau node aerator offline</small></span><input type="checkbox" checked={alerts.disconnected} onChange={(e) => setAlerts({ ...alerts, disconnected: e.target.checked })} /></label>
            <label className="toggle-row"><span><strong>Data tidak valid</strong><small>Pembacaan sensor tidak tersedia atau tidak wajar</small></span><input type="checkbox" checked={alerts.invalid} onChange={(e) => setAlerts({ ...alerts, invalid: e.target.checked })} /></label>
          </div>
          <p className="small-note">Preferensi notifikasi hanya berlaku selama sesi browser ini.</p>
        </section>
      </div>
    </AppShell>
  );
}
