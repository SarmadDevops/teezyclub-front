import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  Mail,
  PlusCircle,
  LogOut,
  Menu,
  X,
  MessageSquare,
  Send,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "orders", label: "Orders", icon: Mail },
    { id: "post", label: "New Release", icon: PlusCircle },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "newsletter", label: "NewsLetter", icon: Send },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token"); // agar token save hai
    navigate("/"); // home page redirect
  };

  const NavContent = () => (
    <>
      {/* Brand */}
      <div className="p-6 pb-8 border-b border-white/5">
        <div className="flex flex-col items-center">
          <div className="w-14 h-14 mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-indigo-500/20 to-purple-500/10 p-1">
            <img
              src="/teezyclublogo.webp"
              alt="Teezy Club Logo"
              className="w-full h-full object-contain brightness-0 invert"
            />
          </div>
          <h2 className="text-base font-black tracking-[0.35em] text-white uppercase">
            TEEZY CLUB
          </h2>
          <p className="text-[9px] font-medium text-slate-500 mt-1 tracking-wider">
            ADMIN PORTAL
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1">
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
              <span className="text-[11px] font-bold uppercase tracking-wider">
                {item.label}
              </span>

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

      {/* Bottom */}
      <div className="p-6 space-y-2 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-rose-500/80 hover:text-rose-400 hover:bg-rose-500/5 rounded-lg transition-all duration-200"
        >
          <LogOut size={14} />
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Logout
          </span>
        </button>

        <p className="text-[7px] text-slate-600 mt-4 uppercase font-bold text-center tracking-[0.2em]">
          v2.0.1 © 2026 TEEZY
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#0F172A] border-b border-white/5 px-5 flex items-center justify-between z-[9999]">
        <div className="flex items-center gap-2">
          <img
            src="/teezyclublogo.webp"
            alt="Logo"
            className="w-6 h-6 invert"
          />
          <span className="text-white text-[10px] font-black tracking-widest uppercase italic">
            Teezy Club
          </span>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className="p-2 text-white bg-indigo-600 rounded-lg shadow-lg active:scale-90 transition-all"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="w-[220px] xl:w-[250px] 2xl:w-[260px] bg-[#0F172A] hidden lg:flex flex-col sticky top-0 h-screen overflow-hidden border-r border-white/5 shadow-xl">
        <NavContent />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[10000] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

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
    </>
  );
}