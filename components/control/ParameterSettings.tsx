"use client";

import { useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import type { ThresholdSettings } from "@/types";
import { defaultThresholds } from "@/data/dummy-data";

export default function ParameterSettings() {
  const [values, setValues] = useState<ThresholdSettings>(defaultThresholds);
  const [saved, setSaved] = useState(false);
  const update = (key: keyof ThresholdSettings, value: number) => { setValues((current) => ({ ...current, [key]: value })); setSaved(false); };
  const reset = () => { setValues(defaultThresholds); setSaved(false); };
  const field = (label: string, key: keyof ThresholdSettings, unit: string, step = "0.1") => <label className="threshold-field"><span>{label}</span><div><input type="number" step={step} value={values[key]} onChange={(event) => update(key, Number(event.target.value))} /><small>{unit}</small></div></label>;
  return <section className="panel control-section"><div className="panel-heading"><div><span className="section-kicker">KONFIGURASI PARAMETER</span><h2>Ambang Batas Kualitas Air</h2><p>Atur rentang nilai untuk kebutuhan pemantauan dan peringatan.</p></div><button className="text-button" onClick={reset}><RotateCcw size={14} />Atur ulang</button></div><div className="threshold-grid"><div className="threshold-group"><div className="threshold-group-heading"><strong>DO</strong><span>Dissolved Oxygen</span></div>{field("Batas minimum", "doMin", "mg/L")}<p className="reference-note">Acuan tampilan: DO minimal 5 mg/L. Perlu disesuaikan dengan kebutuhan budidaya.</p></div><div className="threshold-group"><div className="threshold-group-heading"><strong>Suhu Air</strong><span>Temperature</span></div><div className="threshold-two-fields">{field("Minimum", "temperatureMin", "°C", "1")}{field("Maksimum", "temperatureMax", "°C", "1")}</div><p className="reference-note">Rentang contoh 25–32 °C. Sesuaikan dengan spesies dan kondisi budidaya.</p></div><div className="threshold-group"><div className="threshold-group-heading"><strong>pH</strong><span>Derajat keasaman</span></div><div className="threshold-two-fields">{field("Minimum", "phMin", "pH")}{field("Maksimum", "phMax", "pH")}</div><p className="reference-note">Rentang contoh 6,5–8,5. Bukan nilai kalibrasi sensor.</p></div></div><div className="threshold-footer"><span>Nilai ini hanya konfigurasi lokal pada prototipe frontend.</span><button className="button button-primary" onClick={() => setSaved(true)}><Save size={15} />{saved ? "Tersimpan di simulasi" : "Simpan pengaturan"}</button></div></section>;
}
