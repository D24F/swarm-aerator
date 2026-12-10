import { X } from "lucide-react";
import type { Measurement, SystemActivity } from "@/types";

export default function HistoryDetail({ item, onClose }: { item: Measurement | SystemActivity | null; onClose: () => void }) {
  if (!item) return null;
  const isMeasurement = "do" in item;
  const date = new Date(item.timestamp).toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" });
  return <div className="modal-backdrop" onClick={onClose}><section className="detail-modal" onClick={(event) => event.stopPropagation()}><div className="modal-heading"><div><span className="section-kicker">DETAIL RIWAYAT</span><h2>{isMeasurement ? "Detail Pengukuran" : item.title}</h2></div><button className="icon-button" onClick={onClose} aria-label="Tutup detail"><X size={19} /></button></div><div className="detail-id">ID DATA <strong>{item.id}</strong></div><div className="detail-timestamp">{date}</div>{isMeasurement ? <div className="detail-measure-grid"><div><small>DO</small><strong>{item.do} <i>mg/L</i></strong></div><div><small>Suhu</small><strong>{item.temperature} <i>°C</i></strong></div><div><small>pH</small><strong>{item.ph}</strong></div><div><small>Kualitas air</small><strong>{item.waterQuality}</strong></div><div><small>Validitas data</small><strong>{item.validity}</strong></div></div> : <div className="activity-detail"><p>{item.description}</p><div><small>Kategori</small><strong>{item.category}</strong></div><div><small>Status</small><strong>{item.status}</strong></div></div>}<button className="button button-primary modal-done" onClick={onClose}>Tutup detail</button></section></div>;
}
