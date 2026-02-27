import { TrendingUp } from "lucide-react";

export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border border-[#134E8E]/10 p-8 rounded-[2rem] relative overflow-hidden group hover:shadow-[0_20px_50px_rgba(19,78,142,0.05)] transition-all duration-500">
      
      {/* Top Row: Title & Icon */}
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <span className="text-[10px] font-black text-[#134E8E]/40 uppercase tracking-[0.3em]">
            {title}
          </span>
          <div className="h-0.5 w-4 bg-[#134E8E] rounded-full group-hover:w-10 transition-all duration-700" />
        </div>
        
        {/* Icon Container - Minimal & Sharp */}
        <div className="p-3 bg-[#FFF4EA] text-[#134E8E] rounded-xl group-hover:bg-[#134E8E] group-hover:text-[#FFF4EA] transition-all duration-500">
          {icon}
        </div>
      </div>

      {/* Main Value */}
      <div className="flex items-end gap-3">
        <h3 className="text-4xl font-black text-[#134E8E] tracking-tighter leading-none">
          {value}
        </h3>
        
        {/* Subtle Trend - Adds Professional Context */}
        <div className="flex items-center gap-1 text-[#134E8E]/40 mb-1">
          <TrendingUp size={12} strokeWidth={3} />
          <span className="text-[9px] font-black uppercase tracking-widest">+12%</span>
        </div>
      </div>

      {/* Aesthetic Border Highlight - Hover Effect Only */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#134E8E] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
}