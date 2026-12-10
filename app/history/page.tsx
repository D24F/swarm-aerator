import AppShell from "@/components/layout/AppShell";
import HistoryTabs from "@/components/history/HistoryTabs";
import { activities, measurements } from "@/data/dummy-data";
import { Activity, Database, Download } from "lucide-react";

export default function HistoryPage() {
  return <AppShell title="Riwayat Data" subtitle="Telusuri rekaman pengukuran dan aktivitas sistem."><div className="page-stack"><div className="section-intro"><div><span className="section-kicker">DATA RECORDS</span><h2>Riwayat Monitoring</h2><p>Data dapat dilihat langsung, difilter, dibuka detailnya, atau diunduh.</p></div><div className="last-update"><Download size={15} />Ekspor tersedia dalam format CSV</div></div><div className="history-summary-grid"><div className="summary-mini-card"><span className="summary-mini-icon blue"><Database size={18} /></span><div><small>Total pengukuran</small><strong>{measurements.length} <i>rekaman</i></strong></div></div><div className="summary-mini-card"><span className="summary-mini-icon violet"><Activity size={18} /></span><div><small>Total aktivitas</small><strong>{activities.length} <i>aktivitas</i></strong></div></div></div><HistoryTabs measurements={measurements} activities={activities} /></div></AppShell>;
}
