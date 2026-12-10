"use client";

import { useState } from "react";
import AppShell from "@/components/layout/AppShell";
import DeviceOverview from "@/components/control/DeviceOverview";
import OperationMode, { type OperationModeValue } from "@/components/control/OperationMode";
import ManualControl from "@/components/control/ManualControl";
import ParameterSettings from "@/components/control/ParameterSettings";
import AlertSettings from "@/components/control/AlertSettings";

// Mode otomatis dapat dihilangkan dengan mengubah showAutomatic menjadi false.
const SHOW_AUTOMATIC_MODE = true;

export default function ControlPage() {
  const [mode, setMode] = useState<OperationModeValue>("manual");
  const [aeratorOn, setAeratorOn] = useState(true);
  const changeMode = (nextMode: OperationModeValue) => setMode(nextMode);
  return <AppShell title="Kontrol Alat" subtitle="Pantau status perangkat dan kelola konfigurasi pengoperasian."><div className="page-stack"><div className="section-intro"><div><span className="section-kicker">DEVICE MANAGEMENT</span><h2>Pengelolaan Perangkat</h2><p>Kontrol aerator dan pengaturan parameter sistem.</p></div><div className="last-update">Perangkat <strong>3 terdaftar</strong></div></div><DeviceOverview aeratorOn={aeratorOn} /><div className="control-main-grid"><div className="control-primary-stack"><OperationMode mode={mode} onChange={changeMode} showAutomatic={SHOW_AUTOMATIC_MODE} /><ManualControl active={aeratorOn} onToggle={() => setAeratorOn((current) => !current)} disabled={mode !== "manual"} /></div><div className="control-secondary-stack"><ParameterSettings /><AlertSettings /></div></div></div></AppShell>;
}
