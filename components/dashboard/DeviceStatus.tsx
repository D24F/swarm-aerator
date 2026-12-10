import { Cpu, Fan, RadioTower } from "lucide-react";

const devices = [
  { name: "Node Sensor", detail: "Pengambilan data parameter air", status: "Terhubung", icon: RadioTower, tone: "green" },
  { name: "Node Aerator", detail: "Unit pengendali aerator", status: "Terhubung", icon: Cpu, tone: "green" },
  { name: "Aerator", detail: "Status pengoperasian", status: "Aktif", icon: Fan, tone: "blue" },
];

export default function DeviceStatus() {
  return <section className="panel device-panel"><div className="panel-heading"><div><span className="section-kicker">KONEKTIVITAS</span><h2>Status Perangkat</h2></div><span className="subtle-count">03 UNIT</span></div><div className="device-list">{devices.map(({ name, detail, status, icon: Icon, tone }) => <div className="device-row" key={name}><span className={`device-icon ${tone}`}><Icon size={17} /></span><div className="device-copy"><strong>{name}</strong><small>{detail}</small></div><span className="status-dot-label"><i />{status}</span></div>)}</div></section>;
}
