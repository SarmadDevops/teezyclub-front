import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Trophy, Truck, Zap } from 'lucide-react';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header Section */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-medium uppercase tracking-[0.2em] text-xs mb-3 block">
            Performance Apparel Excellence
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-5 tracking-tight">
            Start Your <span className="font-bold italic text-blue-600">Custom Order</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-normal">
            Discuss your premium tech-fleece, sublimation, or team kit requirements with 
            Pakistan’s leading tracksuit specialists for bulk manufacturing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Professional Info Cards */}
          <div className="lg:col-span-4 space-y-4">
            <ContactInfoCard 
              icon={<Trophy size={18} className="text-white" />} 
              title="Bulk & Club Sales" 
              detail="sales@tracksuitpro.com" 
              bgColor="bg-slate-700" 
            />
            <ContactInfoCard 
              icon={<Truck size={18} className="text-white" />} 
              title="Global Logistics" 
              detail="Sialkot Export Zone, PK" 
              bgColor="bg-blue-500" 
            />
            <ContactInfoCard 
              icon={<Phone size={18} className="text-white" />} 
              title="WhatsApp Hotline" 
              detail="+92 300 1234567" 
              bgColor="bg-emerald-500" 
            />
            
            {/* Manufacturing Highlights */}
            <div className="p-7 rounded-2xl bg-white border border-slate-200 shadow-sm relative overflow-hidden">
               <h4 className="font-semibold text-slate-800 text-lg mb-3">Manufacturing Standards</h4>
               <ul className="space-y-2 text-sm text-slate-500 font-normal">
                 <li className="flex items-center gap-2">• Premium Tech-Fleece & Interlock</li>
                 <li className="flex items-center gap-2">• International Export Grade</li>
                 <li className="flex items-center gap-2">• Rapid Turnaround Time</li>
                 <li className="flex items-center gap-2">• Custom OEM/ODM Branding</li>
               </ul>
            </div>
          </div>

          {/* Right Side: Clean Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider ml-1">Company / Brand Name</label>
                  <input 
                    type="text" 
                    placeholder="E.g. Alpha Fitness"
                    className="w-full bg-slate-50/50 border border-slate-200 px-5 py-3.5 rounded-xl focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all outline-none text-slate-700 font-normal"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider ml-1">Official Email</label>
                  <input 
                    type="email" 
                    placeholder="purchasing@company.com"
                    className="w-full bg-slate-50/50 border border-slate-200 px-5 py-3.5 rounded-xl focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all outline-none text-slate-700 font-normal"
                  />
                </div>
                
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider ml-1">Order Requirements</label>
                  <textarea 
                    rows="5" 
                    placeholder="Describe fabric specs, estimated quantity, and customization..."
                    className="w-full bg-slate-50/50 border border-slate-200 px-5 py-3.5 rounded-xl focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all outline-none text-slate-700 font-normal resize-none"
                  ></textarea>
                </div>
                
                <div className="md:col-span-2 pt-2">
                  <motion.button 
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full md:w-max bg-blue-600 text-white px-10 py-4 rounded-xl font-semibold tracking-wide text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-200 transition-all hover:bg-blue-700"
                  >
                    Request a Quote <Send size={14} />
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ContactInfoCard = ({ icon, title, detail, bgColor }) => (
  <motion.div 
    whileHover={{ x: 5 }}
    className="flex items-center p-5 bg-white rounded-2xl border border-slate-100 shadow-sm"
  >
    <div className={`p-2.5 ${bgColor} rounded-lg mr-4 shadow-sm`}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">{title}</p>
      <p className="text-slate-700 font-medium text-sm md:text-base">{detail}</p>
    </div>
  </motion.div>
);

export default ContactUs;