"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, ArrowRight, Eye, EyeOff, LockKeyhole, Waves } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!username.trim() || !password.trim()) { setError("Nama pengguna dan kata sandi harus diisi."); return; }
    setLoading(true);
    // Autentikasi sementara untuk prototipe; belum memeriksa akun ke backend.
    await new Promise((resolve) => setTimeout(resolve, 450));
    router.push("/");
  };
  return <main className="login-page"><div className="login-decoration decoration-one" /><div className="login-decoration decoration-two" /><section className="login-brand-panel"><div className="login-brand"><span className="brand-mark large"><Waves size={25} /></span><div><strong>SWARM<span>-AERATOR</span></strong><small>WATER MONITORING SYSTEM</small></div></div><div className="login-brand-copy"><span className="section-kicker">SMART AQUACULTURE SYSTEM</span><h1>Monitoring kualitas air, lebih terarah.</h1><p>Platform pemantauan parameter air dan pengelolaan perangkat aerator dalam satu tampilan.</p><div className="login-feature"><span><Activity size={17} /></span><div><strong>Monitoring terintegrasi</strong><small>DO · Suhu · pH · Status perangkat</small></div></div></div><div className="login-brand-footer">SWARM-AERATOR · FRONTEND PROTOTYPE</div></section><section className="login-form-panel"><form className="login-form" onSubmit={handleLogin}><div className="login-mobile-brand"><span className="brand-mark"><Waves size={21} /></span><strong>SWARM-AERATOR</strong></div><span className="section-kicker">SELAMAT DATANG</span><h2>Masuk ke sistem</h2><p>Gunakan akun operator untuk melanjutkan.</p>{error && <div className="login-error">{error}</div>}<label className="login-field"><span>Nama pengguna</span><div><Activity size={17} /><input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Masukkan nama pengguna" autoComplete="username" /></div></label><label className="login-field"><span>Kata sandi</span><div><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Masukkan kata sandi" autoComplete="current-password" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label="Tampilkan kata sandi">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label><button className="login-submit" type="submit" disabled={loading}>{loading ? "Memproses..." : "Masuk ke Dashboard"}<ArrowRight size={17} /></button><div className="login-demo-note">Mode demonstrasi: isi nama pengguna dan kata sandi apa saja.</div></form><div className="login-copyright">© 2026 SWARM-AERATOR · Prototype Interface</div></section></main>;
}
