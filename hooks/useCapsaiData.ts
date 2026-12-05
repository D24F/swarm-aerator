"use client";
import { useEffect, useState } from "react";

export interface BoxStatus {
  suhu: number;
  kelembaban: number;
  gas: number;
  berat: number;
  status_risiko: string;
  sisa_hari: number;
  kipas_status: boolean;
}

export interface LogData {
  waktu: string;
  suhu: number;
  kelembaban: number;
  gas: number;
  berat: number;
}

// Pengganti hook Firebase: data dibaca dari /public/data/dummy.json
export function useCapsaiData() {
  const [data, setData] = useState<BoxStatus | null>(null);
  const [history, setHistory] = useState<LogData[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/dummy.json")
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        setData(json.box_status);
        setHistory(Object.values(json.history_logs) as LogData[]);
      })
      .catch((err) => console.error("Gagal memuat dummy.json", err));
    return () => {
      cancelled = true;
    };
  }, []);

  // Toggle lokal saja (tanpa backend)
  const toggleKipas = () => {
    setData((prev) =>
      prev ? { ...prev, kipas_status: !prev.kipas_status } : prev,
    );
  };

  return { data, history, toggleKipas };
}
