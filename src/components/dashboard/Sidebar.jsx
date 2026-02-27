import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Mail, PlusCircle, LogOut, Settings, Menu, X } from "lucide-react";

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "orders", label: "Orders", icon: Mail },
    { id: "post", label: "New Release", icon: PlusCircle },
  ];

  // Common Navigation Content (Desktop aur Mobile dono ke liye)
  const NavContent = () => (
    <>
      {/* 1. Brand Section */}
      <div className="p-8 pb-10">
        <div className="flex flex-col items-center justify-center">
          <div className="w-16 h-16 mb-4 flex items-center justify-center">
            <img 
              src="/teezyclublogo.webp" 
              alt="Logo" 
              className="w-full h-full object-contain brightness-0 invert opacity-90"
            />
          </div>
          <div className="text-center">
            <h2 className="text-sm font-black tracking-[0.3em] text-white uppercase italic">TEEZY CLUB</h2>
            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-slate-500 mt-2">Management Portal</p>
          </div>
        </div>
      </div>

      {/* 2. Navigation Menu */}
      <nav className="flex-1 px-4 space-y-1">
        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-[0.2em] mb-4 ml-4">Main Menu</p>
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative group ${
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40" 
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-100"
              }`}
            >
              <item.icon size={16} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-[11px] font-bold uppercase tracking-wider">{item.label}</span>
              
              {/* Fixed Active Indicator: layoutId hata di taake slide na kare */}
              {isActive && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute left-0 w-1.5 h-5 bg-white rounded-r-full" 
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* 3. Bottom Actions */}
      <div className="p-6 space-y-2 border-t border-white/5">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-slate-500 hover:text-slate-100 transition-all text-[10px] font-bold uppercase tracking-wider rounded-lg hover:bg-white/5">
          <Settings size={14} /> <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-rose-500/80 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg transition-all duration-200">
          <LogOut size={14} /> <span className="text-[10px] font-bold uppercase tracking-wider">Logout</span>
        </button>
        
        <p className="text-[7px] text-slate-600 mt-4 uppercase font-bold text-center tracking-[0.2em]">
          v2.0.1 © 2026 TEEZY
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* --- TABLET & MOBILE TOP BAR (Visible below 1024px) --- */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0F172A] border-b border-white/5 px-5 flex items-center justify-between z-[9999]">
        <div className="flex items-center gap-2">
           <img src="/teezyclublogo.webp" alt="Logo" className="w-6 h-6 invert" />
           <span className="text-white text-[10px] font-black tracking-widest uppercase italic">Teezy Club</span>
        </div>
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 text-white bg-indigo-600 rounded-lg shadow-lg active:scale-90 transition-all"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* --- DESKTOP SIDEBAR (Visible above 1024px) --- */}
      <aside className="w-[240px] bg-[#0F172A] hidden lg:flex flex-col sticky top-0 h-screen overflow-hidden border-r border-white/5">
        <NavContent />
      </aside>

      {/* --- MOBILE/TABLET DRAWER --- */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[10000] lg:hidden">
            {/* Dark Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Sidebar Content */}
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="absolute top-0 left-0 w-[280px] h-full bg-[#0F172A] flex flex-col shadow-2xl"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              <NavContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* --- PADDING FOR MAIN CONTENT (Visible on Tablet/Mobile) --- */}
      <div className="h-16 lg:hidden" /> 
    </>
  );
}