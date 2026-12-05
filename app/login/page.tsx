"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Sprout, ArrowRight, Activity, Leaf } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Mode UI saja: login disimulasikan, email/password apa pun diterima.
    // Sambungkan ke autentikasi asli nanti di sini.
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      router.push("/");
    } catch {
      setError("Email atau Password salah! Silakan periksa kembali.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-white relative">
      {/* SISI KIRI: Formulir Login */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 lg:p-24 relative overflow-hidden bg-white z-10">
        {/* Pola Background Cabai Halus di Sisi Kiri */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.08] z-0"
          style={{
            backgroundImage: `url("/image/pattern-chilli1.png")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></div>

        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-10">
          {/* Logo & Judul Form */}
          <div className="mb-10 text-center">
            <div className="flex justify-center">
              <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-600/20 relative overflow-hidden">
                <Sprout className="w-6 h-6 text-white relative z-10" />
              </div>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              Selamat Datang Kembali
            </h1>
            <p className="text-slate-500 font-medium text-sm">
              Masuk ke sistem kontrol CAPSAI-QUEEN BOX Anda.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100 font-semibold flex items-center animate-in fade-in">
              <Activity className="w-5 h-5 mr-2 shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-slate-700 text-sm font-bold">
                Alamat Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-green-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:bg-white transition-all font-medium"
                  placeholder="admin@capsai.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-slate-700 text-sm font-bold">
                Kata Sandi
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-green-600 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-green-600 focus:bg-white transition-all font-medium"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-4 text-white font-bold rounded-xl shadow-sm flex items-center justify-center transition-all duration-300 ${
                loading
                  ? "bg-slate-300 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 hover:shadow-lg hover:shadow-green-600/30 hover:-translate-y-0.5"
              }`}
            >
              {loading ? (
                "Memproses Autentikasi..."
              ) : (
                <>
                  Masuk ke Dashboard
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-900 overflow-hidden items-center justify-center">
        <div
          className="absolute inset-0 z-0 opacity-50 pointer-events-none bg-no-repeat bg-cover bg-right"
          style={{
            backgroundImage: `url('/image/chilli-background2.png')`,
          }}
        ></div>

        {/* Konten Teks Branding */}
        <div className="relative z-10 max-w-lg p-12 text-center">
          <div className="mb-8 inline-flex items-center justify-center py-3 px-6 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
            <h2 className="text-4xl font-extrabold text-white tracking-tight flex items-center gap-1">
              QUEEN<span className="text-green-400">BOX</span>
              {/* Ornamen Daun/Cabai di Logo */}
              <Leaf className="w-6 h-6 text-green-400 ml-1 rotate-45" />
            </h2>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 leading-tight drop-shadow-md">
            Inovasi Smart Storage Cabai Berbasis Internet of Things
          </h3>
          <p className="text-green-100/80 tracking-tight text-lg leading-relaxed drop-shadow-sm font-medium">
            Pengendalian mikroklimat otomatis untuk menekan tingkat pembusukan
            (food loss) dan menjaga kualitas panen secara real-time.
          </p>
        </div>
      </div>
    </div>
  );
}
