import type { Measurement, SystemActivity, ThresholdSettings } from "@/types";

// Data simulasi untuk pengembangan tampilan; bukan pembacaan sensor nyata.
export const measurements: Measurement[] = [
  { id: "M-024", timestamp: "2026-12-09T12:20:00+07:00", do: 6.2, temperature: 28.5, ph: 7.2, waterQuality: "Baik", validity: "Valid" },
  { id: "M-023", timestamp: "2026-12-09T12:15:00+07:00", do: 6.0, temperature: 28.4, ph: 7.1, waterQuality: "Baik", validity: "Valid" },
  { id: "M-022", timestamp: "2026-12-09T12:10:00+07:00", do: 5.8, temperature: 28.6, ph: 7.0, waterQuality: "Baik", validity: "Valid" },
  { id: "M-021", timestamp: "2026-12-09T12:05:00+07:00", do: 5.5, temperature: 28.8, ph: 6.9, waterQuality: "Kurang", validity: "Valid" },
  { id: "M-020", timestamp: "2026-12-09T12:00:00+07:00", do: 5.2, temperature: 29.0, ph: 6.8, waterQuality: "Kurang", validity: "Valid" },
  { id: "M-019", timestamp: "2026-12-09T11:55:00+07:00", do: 5.7, temperature: 28.7, ph: 7.0, waterQuality: "Baik", validity: "Valid" },
  { id: "M-018", timestamp: "2026-12-09T11:50:00+07:00", do: 6.1, temperature: 28.3, ph: 7.2, waterQuality: "Baik", validity: "Valid" },
  { id: "M-017", timestamp: "2026-12-09T11:45:00+07:00", do: 6.3, temperature: 28.2, ph: 7.3, waterQuality: "Baik", validity: "Valid" },
  { id: "M-016", timestamp: "2026-12-09T11:40:00+07:00", do: 6.0, temperature: 28.4, ph: 7.1, waterQuality: "Baik", validity: "Valid" },
  { id: "M-015", timestamp: "2026-12-09T11:35:00+07:00", do: 5.9, temperature: 28.6, ph: 7.0, waterQuality: "Baik", validity: "Valid" },
  { id: "M-014", timestamp: "2026-12-09T11:30:00+07:00", do: 5.4, temperature: 29.1, ph: 6.8, waterQuality: "Kurang", validity: "Valid" },
  { id: "M-013", timestamp: "2026-12-09T11:25:00+07:00", do: 5.6, temperature: 28.9, ph: 6.9, waterQuality: "Kurang", validity: "Valid" },
];

export const activities: SystemActivity[] = [
  { id: "A-008", timestamp: "2026-12-09T12:15:00+07:00", title: "Aerator dinyalakan", description: "Perintah ON diterapkan pada unit aerator.", category: "Aerator", status: "Berhasil" },
  { id: "A-007", timestamp: "2026-12-09T11:50:00+07:00", title: "Mode operasi diubah", description: "Mode operasi diubah menjadi Manual.", category: "Konfigurasi", status: "Informasi" },
  { id: "A-006", timestamp: "2026-12-09T11:30:00+07:00", title: "Koneksi sensor pulih", description: "Node sensor kembali terhubung ke sistem.", category: "Sensor", status: "Berhasil" },
  { id: "A-005", timestamp: "2026-12-09T11:10:00+07:00", title: "Data sensor tidak valid", description: "Satu pembacaan diabaikan karena berada di luar pemeriksaan validitas.", category: "Sensor", status: "Peringatan" },
  { id: "A-004", timestamp: "2026-12-09T10:45:00+07:00", title: "Aerator dimatikan", description: "Status aerator berubah menjadi OFF.", category: "Aerator", status: "Berhasil" },
  { id: "A-003", timestamp: "2026-12-09T10:30:00+07:00", title: "Ambang batas diperbarui", description: "Pengaturan batas parameter diperbarui oleh pengguna.", category: "Konfigurasi", status: "Informasi" },
];

// Rentang awal hanya contoh UI. Sesuaikan dengan jenis budidaya dan arahan teknis.
export const defaultThresholds: ThresholdSettings = {
  doMin: 5,
  temperatureMin: 25,
  temperatureMax: 32,
  phMin: 6.5,
  phMax: 8.5,
};

export const chartData = [...measurements].reverse().map((item) => ({
  time: new Date(item.timestamp).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
  do: item.do,
  temperature: item.temperature,
  ph: item.ph,
}));
