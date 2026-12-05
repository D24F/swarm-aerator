import { LogOut, Sprout } from "lucide-react";

export default function Header({ onLogout }: { onLogout: () => void }) {
  return (
    <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
      <div className="flex items-center md:hidden">
        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-2 shadow-md">
          <Sprout className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-lg font-extrabold text-slate-800 tracking-tight">
          CAPSAI<span className="text-green-600">BOX</span>
        </h1>
      </div>
      <div className="hidden md:block py-2">
        {/* <p className="text-sm text-slate-500 font-medium">Overview</p> */}
        <h2 className="text-2xl font-bold text-slate-800">
          Monitoring Kondisi
        </h2>
      </div>
      <div className="flex items-center space-x-3">
        <div className="hidden sm:flex items-center bg-green-50 text-green-600 px-4 py-2 rounded-full text-sm font-semibold border border-green-100">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
          Sistem Online
        </div>
        <button
          onClick={onLogout}
          className="md:hidden p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
