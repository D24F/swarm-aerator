import { ArrowUpRight, ShieldCheck, Waves } from "lucide-react";

export default function WaterQualityOverview() {
  return (
    <section className="quality-card">
      <div className="quality-card-glow" />
      <div className="quality-topline"><div className="quality-label"><span className="quality-icon"><Waves size={18} /></span><div><span className="section-kicker">EVALUASI KONDISI AIR</span><h2>Kualitas Air Keseluruhan</h2></div></div><span className="live-tag"><i /> SIMULASI</span></div>
      <div className="quality-main"><div><div className="quality-value">Baik</div><p>Kondisi air berada pada kategori baik berdasarkan evaluasi parameter.</p></div><div className="quality-status"><ShieldCheck size={23} /><span>Dalam kondisi baik</span></div></div>
      <div className="quality-bottom"><span>Evaluasi Fuzzy Logic · DO, suhu, dan pH</span><span className="quality-link">Lihat parameter <ArrowUpRight size={14} /></span></div>
    </section>
  );
}
