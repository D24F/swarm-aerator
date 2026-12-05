import { LayoutDashboard, Settings, LogOut, Sprout } from "lucide-react";

export default function Sidebar({ onLogout }: { onLogout: () => void }) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex-col justify-between hidden md:flex z-10 shadow-sm shrink-0">
      <div>
        <div className="h-20 flex items-center px-8 border-b border-slate-100">
          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center mr-3 shadow-md">
            <Sprout className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">
            CAPSAI<span className="text-green-600">BOX</span>
          </h1>
        </div>
        <nav className="p-4 mt-4 space-y-2">
          <button className="flex items-center w-full px-4 py-3 bg-green-50 text-green-700 rounded-xl font-semibold transition-colors">
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </button>
        </nav>
      </div>
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={onLogout}
          className="flex items-center w-full px-4 py-3 text-red-600 hover:bg-red-100 hover:cursor-pointer rounded-xl font-medium transition-colors group"
        >
          <LogOut className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
          Logout
        </button>
      </div>
    </aside>
  );
}
