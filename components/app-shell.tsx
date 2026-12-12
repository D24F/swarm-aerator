"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type ActivePage = "dashboard" | "history" | "control";

const navItems = [
  { href: "/", key: "dashboard", label: "Dashboard", icon: "grid" },
  { href: "/history", key: "history", label: "Riwayat", icon: "clock" },
  { href: "/control", key: "control", label: "Kontrol & Pengaturan", icon: "sliders" },
] as const;

export function AppShell({ children, active, title, subtitle }: { children: React.ReactNode; active: ActivePage; title: string; subtitle: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="app-layout">
      {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Tutup menu" />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">S</div>
          <div><strong>SWARM<span>-</span>Aerator</strong><small>MONITORING SYSTEM</small></div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Tutup menu">×</button>
        </div>
        <div className="workspace-label">MENU UTAMA</div>
        <nav className="side-nav">
          {navItems.map((item) => <Link key={item.key} href={item.href} onClick={() => setMobileOpen(false)} className={`nav-link ${active === item.key ? "nav-active" : ""}`}><NavIcon name={item.icon} /><span>{item.label}</span>{active === item.key && <i />}</Link>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="system-mini-card"><span className="pulse-dot" /><div><strong>Sistem aktif</strong><small>Mode monitoring</small></div></div>
          <div className="profile-row"><div className="avatar">A</div><div><strong>Administrator</strong><small>Pengguna demo</small></div><Link href="/login" title="Keluar" className="logout-link">↗</Link></div>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><span /><span /><span /></button>
          <div className="breadcrumb">SWARM-Aerator <span>/</span> <strong>{title}</strong></div>
          <div className="topbar-right"><span className="environment-tag">DEMO ENVIRONMENT</span><div className="top-avatar">A</div></div>
        </header>
        <div className="page-content">
          <div className="page-heading"><div><span className="eyebrow">MONITORING SYSTEM</span><h1>{title}</h1><p>{subtitle}</p></div><div className="heading-date"><span>LOKASI OPERASI</span><strong>Area Budidaya</strong></div></div>
          {children}
          <footer className="app-footer"><span>© 2026 SWARM-Aerator</span><span>Frontend prototype · Data simulasi</span></footer>
        </div>
      </main>
    </div>
  );
}

function NavIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" /><circle cx="15" cy="12" r="2" /><circle cx="8" cy="18" r="2" /></>,
  };
  return <svg className="nav-icon" viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}
