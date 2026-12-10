import AppShell from "@/components/layout/AppShell";
import WaterQualityOverview from "@/components/dashboard/WaterQualityOverview";
import SensorMetrics from "@/components/dashboard/SensorMetrics";
import MainMonitoringChart from "@/components/dashboard/MainMonitoringChart";
import DeviceStatus from "@/components/dashboard/DeviceStatus";
import AlertPanel from "@/components/dashboard/AlertPanel";

export default function DashboardPage() {
  return <AppShell title="Dashboard" subtitle="Ringkasan kondisi kualitas air dan perangkat secara langsung.">
    <div className="page-stack">
      <div className="section-intro"><div><span className="section-kicker">OVERVIEW</span><h2>Ringkasan Monitoring</h2><p>Pantau kualitas air, parameter sensor, dan kondisi perangkat.</p></div><div className="last-update"><span className="update-indicator" />Pembaruan terakhir <strong>12:20:00</strong></div></div>
      {/* Evaluasi kualitas air menjadi informasi utama dashboard. */}
      <WaterQualityOverview />
      {/* Parameter sensor ditampilkan sebagai informasi pendukung. */}
      <SensorMetrics />
      <div className="dashboard-lower-grid"><MainMonitoringChart /><div className="dashboard-side-stack"><DeviceStatus /><AlertPanel /></div></div>
    </div>
  </AppShell>;
}
