import { AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AlertPanel() {
  return <section className="panel alert-panel"><div className="panel-heading"><div><span className="section-kicker">PEMBERITAHUAN</span><h2>Peringatan Sistem</h2></div><span className="alert-counter">0</span></div><div className="empty-alert"><span><CheckCircle2 size={20} /></span><div><strong>Tidak ada peringatan aktif</strong><p>Belum ada kondisi yang memerlukan perhatian pada data simulasi.</p></div></div><div className="alert-info"><AlertTriangle size={14} /><span>Peringatan akan muncul ketika data melewati ambang batas atau perangkat terputus.</span></div></section>;
}
