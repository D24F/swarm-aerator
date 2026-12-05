import { ElementType } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: ElementType;
  iconBgClass: string;
  iconTextClass: string;
  isRiskCard?: boolean; // Khusus untuk kartu risiko
}

export default function StatCard({
  title,
  value,
  unit,
  icon: Icon,
  iconBgClass,
  iconTextClass,
  isRiskCard,
}: StatCardProps) {
  return (
    <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
      {isRiskCard && (
        <div
          className={`absolute top-0 right-0 w-24 h-24 rounded-bl-full -mr-4 -mt-4 opacity-10 transition-transform group-hover:scale-110 ${iconBgClass.replace("bg-", "bg-").replace("50", "500")}`}
        ></div>
      )}

      <div className="flex justify-between items-start mb-4 relative">
        <div
          className={`p-3 rounded-xl group-hover:scale-110 transition-transform ${iconBgClass} ${iconTextClass}`}
        >
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <p className="text-slate-500 text-sm font-medium relative">{title}</p>
      <p
        className={`text-3xl font-bold mt-1 relative ${isRiskCard ? iconTextClass : "text-slate-800"}`}
      >
        {value}
        {unit && <span className="text-lg text-slate-400 ml-1">{unit}</span>}
      </p>
    </div>
  );
}
