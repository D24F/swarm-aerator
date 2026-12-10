import { Activity, Droplets, Thermometer } from "lucide-react";

const metrics = [
  { label: "Dissolved Oxygen", short: "DO", value: "6.2", unit: "mg/L", icon: Droplets, tone: "blue", note: "Oksigen terlarut" },
  { label: "Suhu Air", short: "SUHU", value: "28.5", unit: "°C", icon: Thermometer, tone: "orange", note: "Temperatur air" },
  { label: "Derajat Keasaman", short: "pH", value: "7.2", unit: "", icon: Activity, tone: "violet", note: "Tingkat keasaman" },
];

export default function SensorMetrics() {
  return <section className="metric-grid">{metrics.map(({ label, short, value, unit, icon: Icon, tone, note }) => <article className="metric-card" key={short}><div className="metric-card-top"><span className={`metric-icon ${tone}`}><Icon size={18} /></span><span className="metric-code">{short}</span></div><div className="metric-value">{value}<small>{unit}</small></div><div className="metric-label">{label}</div><div className="metric-note">{note}</div></article>)}</section>;
}
