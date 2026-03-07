import React, { useState } from "react";
import { 
  ChevronRight, Truck, RotateCcw, Globe, 
  ShieldCheck, Clock, CreditCard, Sparkles 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShippingReturns() {
  const [openSection, setOpenSection] = useState(null);

  const sections = [
    {
      id: "shipping",
      title: "Logistics & Delivery",
      subtitle: "Processing times, rates and global tracking",
      icon: <Truck className="w-4 h-4 md:w-5 md:h-5" />,
      accent: "from-blue-600 to-cyan-500",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-2">
          <div className="bg-white border border-slate-100 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2 text-indigo-400">
              <Clock size={12} />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Efficiency</span>
            </div>
            <p className="text-sm md:text-base font-bold text-zinc-800">1–2 Day Processing</p>
            <p className="text-[11px] md:text-sm text-zinc-500 mt-1">Orders placed before 2PM are dispatched same-day.</p>
          </div>
          <div className="bg-white border border-slate-100 p-3 md:p-4 rounded-xl md:rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-2 text-indigo-400">
              <CreditCard size={12} />
              <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest">Pricing</span>
            </div>
            <p className="text-sm md:text-base font-bold text-zinc-800">Complimentary Shipping</p>
            <p className="text-[11px] md:text-sm text-zinc-500 mt-1">Applied automatically on all orders exceeding $50.</p>
          </div>
        </div>
      )
    },
    {
      id: "returns",
      title: "Returns & Exchanges",
      subtitle: "Our 14-day hassle-free guarantee",
      icon: <RotateCcw className="w-4 h-4 md:w-5 md:h-5" />,
      accent: "from-indigo-600 to-purple-500",
      content: (
        <div className="space-y-3 md:py-2">
          <p className="text-xs md:text-base text-zinc-600 leading-relaxed">
            If your selection isn't quite right, we offer a seamless return process. Items must be in original condition.
          </p>
          <div className="flex flex-wrap gap-2">
            {["14-Day Window", "Unworn Condition", "Original Packaging"].map((tag) => (
              <span key={tag} className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[8px] md:text-[10px] font-bold rounded-full border border-indigo-100 uppercase">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )
    },
    {
      id: "international",
      title: "International Transit",
      subtitle: "Customs, duties and worldwide reach",
      icon: <Globe className="w-4 h-4 md:w-5 md:h-5" />,
      accent: "from-emerald-600 to-teal-500",
      content: (
        <div className="p-4 md:p-5 bg-emerald-50/30 border border-emerald-100/50 rounded-xl md:rounded-2xl relative overflow-hidden">
          <div className="flex items-start gap-3 md:gap-4 relative z-10">
             <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600 shrink-0">
                <ShieldCheck size={16} />
             </div>
             <div>
                <p className="text-sm md:text-base font-bold text-zinc-800">Duty & Tax Compliance</p>
                <p className="text-[11px] md:text-sm text-zinc-600 mt-1 leading-relaxed">
                    Global shipping takes 7–21 business days. Note that local customs may apply.
                </p>
             </div>
          </div>
          <Globe size={80} className="absolute -right-4 -bottom-4 text-emerald-100/40" />
        </div>
      )
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#FDFDFE] flex items-start md:items-center justify-center p-4 sm:p-6 md:p-10 font-sans overflow-x-hidden">
      {/* Background aesthetics - Hidden on very small screens for performance */}
      <div className="hidden sm:block absolute top-[-5%] right-[-5%] w-48 md:w-72 h-48 md:h-72 bg-blue-50 rounded-full blur-[80px] md:blur-[100px] opacity-60" />
      <div className="hidden sm:block absolute bottom-[-5%] left-[-5%] w-48 md:w-72 h-48 md:h-72 bg-indigo-50 rounded-full blur-[80px] md:blur-[100px] opacity-60" />

      <div className="w-full max-w-2xl relative z-10 pt-8 md:pt-0">
        <header className="mb-8 md:mb-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-500 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] mb-4 border border-indigo-100">
            <Sparkles size={10} className="text-amber-500" /> Policy Center
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
          Shipping And <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Return Center</span>
          </h2>
          <p className="text-zinc-500 mt-2 md:mt-3 text-[11px] md:text-sm font-medium px-4">Policy details for the Teezy Club community</p>
        </header>

        <div className="space-y-3 md:space-y-4">
          {sections.map((section, index) => {
            const isActive = openSection === section.id;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={section.id} 
                className={`group transition-all duration-500 rounded-[20px] md:rounded-[32px] ${
                  isActive ? "bg-white shadow-xl shadow-indigo-100/40" : "hover:translate-y-[-1px]"
                }`}
              >
                <button
                  onClick={() => setOpenSection(isActive ? null : section.id)}
                  className={`w-full flex items-center gap-3 md:gap-6 p-4 md:p-7 text-left transition-all duration-300 rounded-[20px] md:rounded-[32px] border ${
                    isActive ? "border-indigo-100" : "border-transparent bg-white shadow-sm hover:border-slate-200"
                  }`}
                >
                  <div className={`p-2.5 md:p-4 rounded-xl md:rounded-2xl transition-all duration-500 shrink-0 ${
                    isActive ? `bg-gradient-to-br ${section.accent} text-white shadow-lg scale-105 md:scale-110` : "bg-slate-50 text-slate-500 group-hover:bg-slate-100"
                  }`}>
                    {section.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className={`text-[10px] md:text-sm font-extrabold uppercase tracking-wider truncate transition-colors duration-300 ${
                      isActive ? "text-indigo-600" : "text-zinc-800"
                    }`}>
                      {section.title}
                    </h4>
                    <p className={`text-[9px] md:text-xs mt-0.5 md:mt-1 font-medium truncate ${
                      isActive ? "text-indigo-400" : "text-zinc-400"
                    }`}>
                      {section.subtitle}
                    </p>
                  </div>

                  <motion.div
                    animate={{ rotate: isActive ? 90 : 0, scale: isActive ? 1.1 : 1 }}
                    className={`p-1 rounded-full shrink-0 ${isActive ? "bg-indigo-50 text-indigo-600" : "text-slate-300"}`}
                  >
                    <ChevronRight size={18} className="md:w-5 md:h-5" strokeWidth={3} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                    >
                      <div className="px-5 md:px-10 pb-6 md:pb-8 pt-1">
                        <div className="h-px bg-slate-50 w-full mb-4 md:mb-6" />
                        {section.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <footer className="mt-10 md:mt-14 text-center pb-6">
          <p className="text-[9px] md:text-[12px] text-zinc-500 font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] opacity-80">
            Precision & Quality — <span className="text-indigo-600">Teezy Club</span>
          </p>
        </footer>
      </div>
    </div>
  );
}