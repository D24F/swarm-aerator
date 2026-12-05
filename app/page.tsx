"use client";
import { useRouter } from "next/navigation";

// Mengimpor Komponen dan Hook yang sudah kita pecah
import { useCapsaiData } from "@/hooks/useCapsaiData";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import HistoryChart from "@/components/HistoryChart";
import {
  Thermometer,
  Droplets,
  Wind,
  Scale,
  Activity,
  Fan,
  Power,
} from "lucide-react";

export default function Dashboard() {
  const router = useRouter();

  // Data diambil dari /public/data/dummy.json (tanpa backend)
  const { data, history, toggleKipas } = useCapsaiData();

  const handleLogout = () => {
    router.push("/login");
  };

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-lg font-medium text-slate-600 animate-pulse">
          Memuat Data...
        </p>
      </div>
    );
  }

  // Logika penentuan warna kartu Risiko Ahmad Faliansyah
  const getRiskColors = (status: string) => {
    if (status === "High") return { bg: "bg-red-50", text: "text-red-500" };
    if (status === "Medium")
      return { bg: "bg-yellow-50", text: "text-yellow-600" };
    return { bg: "bg-green-50", text: "text-green-500" };
  };
  const riskColors = getRiskColors(data.status_risiko);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      <Sidebar onLogout={handleLogout} />

      <main className="flex-1 flex flex-col h-full overflow-y-auto relative w-full">
        <Header onLogout={handleLogout} />

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6 md:space-y-8 animate-in fade-in duration-700">
          {/* 5 Kartu Indikator yang jauh lebih rapi karena dicetak dari komponen */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            <StatCard
              title="Suhu Internal"
              value={data.suhu}
              unit="°C"
              icon={Thermometer}
              iconBgClass="bg-red-50"
              iconTextClass="text-red-500"
            />
            <StatCard
              title="Kelembaban"
              value={data.kelembaban}
              unit="%"
              icon={Droplets}
              iconBgClass="bg-blue-50"
              iconTextClass="text-blue-500"
            />
            <StatCard
              title="Kadar Gas"
              value={data.gas}
              unit="ppm"
              icon={Wind}
              iconBgClass="bg-purple-50"
              iconTextClass="text-purple-500"
            />
            <StatCard
              title="Berat Stok"
              value={data.berat}
              unit="kg"
              icon={Scale}
              iconBgClass="bg-emerald-50"
              iconTextClass="text-emerald-600"
            />
            <div className="sm:col-span-2 lg:col-span-1">
              <StatCard
                title="Status Risiko"
                value={data.status_risiko}
                icon={Activity}
                iconBgClass={riskColors.bg}
                iconTextClass={riskColors.text}
                isRiskCard={true}
              />
            </div>
          </div>

          {/* Sesi Bawah: Pemisahan Layout agar Grafik Tampil Proporsional */}
          <div className="flex flex-col lg:flex-row gap-6 pb-8 items-start">
            {/* Sisi Kiri: Kumpulan 3 Chart Baru (Memakan space 70%) */}
            <div className="w-full lg:w-8/12 space-y-6">
              <HistoryChart data={history} />
            </div>

            {/* Sisi Kanan: Panel Kontrol Kipas Tetap Melayang di Samping (Space 30%) */}
            <div className="w-full lg:w-4/12 bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between sticky top-24">
              <div>
                <div className="flex items-center mb-6">
                  <div className="p-2 bg-slate-100 rounded-lg mr-3">
                    <Fan
                      className={`w-5 h-5 ${data.kipas_status ? "text-green-500 animate-spin" : "text-slate-400"}`}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    Kontrol Ventilasi
                  </h3>
                </div>
                <p className="text-slate-500 text-sm mb-6">
                  Aktifkan kipas secara manual untuk membuang penumpukan gas dan
                  panas berlebih dari dalam ruang penyimpanan.
                </p>
              </div>

              <button
                onClick={toggleKipas}
                className={`relative w-full py-4 rounded-xl font-bold flex justify-center items-center overflow-hidden transition-all duration-300 ${
                  data.kipas_status
                    ? "bg-slate-800 hover:bg-slate-900 text-white"
                    : "bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20"
                }`}
              >
                <Power
                  className={`w-5 h-5 mr-2 ${data.kipas_status ? "text-red-400" : "text-white"}`}
                />
                {data.kipas_status ? "Matikan Kipas" : "Nyalakan Kipas"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
