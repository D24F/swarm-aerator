"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Activity, Bell, ChevronDown, ClipboardList, LayoutDashboard, LogOut, Menu, Waves, X, SlidersHorizontal, Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

const navigation = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/history", label: "Riwayat Data", icon: ClipboardList },
  { href: "/control", label: "Kontrol Alat", icon: SlidersHorizontal },
];

export default function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Tema disimpan di browser agar pilihan pengguna tetap digunakan saat kembali membuka website.
  useEffect(() => {
    const savedTheme = window.localStorage.getItem("swarm-aerator-theme");
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("swarm-aerator-theme", nextTheme);
  };

  // Navigasi dan kerangka halaman dipisahkan dari isi setiap fitur.
  const sidebar = (
    <>
      <div className="brand-lockup">
        <div className="brand-mark"><Waves size={21} /></div>
        <div><strong>SWARM<span>-AERATOR</span></strong><small>WATER MONITORING SYSTEM</small></div>
      </div>
      <div className="sidebar-section-label">MENU UTAMA</div>
      <nav className="sidebar-nav">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`nav-link ${active ? "active" : ""}`}><Icon size={18} /><span>{label}</span>{active && <span className="nav-active-dot" />}</Link>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-help"><div className="help-icon"><Activity size={17} /></div><div><strong>Monitoring aktif</strong><small>Data simulasi frontend</small></div></div>
        <button className="nav-link logout-link" onClick={() => router.push("/login")}><LogOut size={18} /><span>Keluar</span></button>
      </div>
    </>
  );

  return (
    <div className="app-frame">
      <aside className="sidebar desktop-sidebar">{sidebar}</aside>
      {mobileOpen && <div className="mobile-backdrop" onClick={() => setMobileOpen(false)}><aside className="sidebar mobile-sidebar" onClick={(event) => event.stopPropagation()}><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Tutup menu"><X size={20} /></button>{sidebar}</aside></div>}
      <div className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu-button" onClick={() => setMobileOpen(true)} aria-label="Buka menu"><Menu size={20} /></button>
          <div className="topbar-context"><span className="eyebrow">SWARM-AERATOR / MONITORING</span><h1>{title}</h1><p>{subtitle}</p></div>
          <div className="topbar-actions"><div className="connection-pill"><span /> Sistem simulasi</div><button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={theme === "light" ? "Aktifkan tema gelap" : "Aktifkan tema terang"} title={theme === "light" ? "Dark mode" : "Light mode"}>{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</button><button className="icon-button notification-button" aria-label="Notifikasi"><Bell size={18} /><i /></button><div className="user-menu"><div className="avatar">AD</div><div><strong>Administrator</strong><small>Operator sistem</small></div><ChevronDown size={15} className="muted-icon" /></div></div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="app-footer"><span>SWARM-AERATOR · Monitoring & Control Interface</span><span>Frontend prototype · Data simulasi</span></footer>
      </div>
    </div>
  );
}
