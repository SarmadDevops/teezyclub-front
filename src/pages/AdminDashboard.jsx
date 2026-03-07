import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Sidebar from "../components/dashboard/Sidebar";
import InventorySection from "../components/dashboard/InventorySection";
import OrdersSection from "../components/dashboard/OrdersSection";
import PostArticleSection from "../components/dashboard/PostArticleSection";
import ContactUs from "../components/dashboard/ContactUs";
import DiscountOffers from "../components/dashboard/DiscountOffers";

export default function Dashboard() {
  // ✅ Get last active tab from localStorage or default to 'inventory'
  const [activeTab, setActiveTab] = useState(
    () => localStorage.getItem("dashboardActiveTab") || "inventory",
  );

  const [products, setProducts] = useState([]);

  const titles = {
    inventory: "Inventory",
    orders: "Orders",
    post: "New Release",
    messages: "Customer Messages",
    newsletter: "Customer Newsletter",
  };

  // ✅ Save activeTab to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("dashboardActiveTab", activeTab);
  }, [activeTab]);

  return (
    <div className="flex min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans antialiased overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative max-w-[1920px] mx-auto">
        <header className="px-3 sm:px-4 md:px-6 lg:px-10 py-3 sm:py-4 flex justify-between items-center bg-white/70 backdrop-blur-md border-b border-slate-100 z-10">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <div className="w-10 lg:hidden" />

            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={activeTab}
              className="flex flex-col min-w-0 flex-1"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 mb-0.5">
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-slate-400">
                  Admin
                </span>
                <span className="text-[8px] sm:text-[9px] text-slate-300">
                  /
                </span>
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-indigo-600 truncate">
                  {activeTab === "post" ? "New Release" : activeTab}
                </span>
              </div>
              <h1 className="text-base sm:text-lg lg:text-xl font-bold tracking-tight text-slate-900 truncate">
                {titles[activeTab] || "Dashboard"}
              </h1>
            </motion.div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-slate-100 flex-shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-900 leading-none">
                Admin Drop
              </p>
              <p className="text-[8px] sm:text-[9px] font-medium text-slate-400 mt-1">
                Store Manager
              </p>
            </div>
            <div className="h-8 w-8 sm:h-9 sm:w-9 bg-slate-900 text-white rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-[9px] sm:text-[10px] shadow-sm ring-2 ring-slate-50 transition-transform hover:scale-105 cursor-pointer flex-shrink-0">
              AD
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 lg:p-8 custom-scrollbar bg-[#F8FAFC]">
          <div className="h-14 lg:hidden" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="max-w-[1400px] mx-auto h-full"
            >
              <div className="bg-white rounded-2xl lg:rounded-[2rem] border border-slate-200/60 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] min-h-full">
                {activeTab === "inventory" && <InventorySection />}
                {activeTab === "orders" && <OrdersSection />}
                {activeTab === "post" && (
                  <PostArticleSection setProducts={setProducts} />
                )}
                {activeTab === "messages" && <ContactUs />}
                 {activeTab === "newsletter" && <DiscountOffers/>}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
}
