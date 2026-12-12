"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (username.trim() === "admin" && password === "admin123") {
      sessionStorage.setItem("swarm-demo-login", "true");
      router.push("/");
      return;
    }
    setError("Username atau password demo tidak sesuai.");
  }

  return (
    <main className="login-page">
      <div className="login-decoration decoration-one" />
      <div className="login-decoration decoration-two" />
      <section className="login-card">
        <div className="brand-mark large-mark">S</div>
        <p className="eyebrow">SWARM-AERATOR SYSTEM</p>
        <h1>Selamat datang</h1>
        <p className="login-description">Masuk untuk memantau kondisi perairan dan perangkat aerator.</p>
        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="username">Username</label>
          <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username" autoComplete="username" required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan password" autoComplete="current-password" required />
          {error && <p className="form-error">{error}</p>}
          <button className="button button-primary login-submit" type="submit">Masuk ke Dashboard <span>→</span></button>
        </form>
        <div className="demo-credentials"><strong>Akun demo</strong><span>admin / admin123</span></div>
        <p className="login-footnote">Autentikasi ini hanya simulasi frontend.</p>
      </section>
      <p className="login-copyright">SWARM-Aerator · Sistem Monitoring USV</p>
    </main>
  );
}
