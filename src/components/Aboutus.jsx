import React from 'react';
import { Truck, ShieldCheck, Zap, RefreshCcw } from 'lucide-react'; // Lucide icons use kar rahe hain

const AboutUs = () => {
  return (
    <div className="bg-white py-16 px-6 sm:px-12 lg:px-24 font-sans">
      {/* 1. Hero Section with subtle background pattern */}
      <section className="relative max-w-5xl mx-auto text-center mb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
        <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Our Journey</span>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mt-4 mb-8 tracking-tight">
          Crafting the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Performance.</span>
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          Hum sirf kapde nahi banate, hum comfort aur confidence deliver karte hain. 
          Hamara har tracksuit ek perfection ki misaal hai jo aapki active life ko support karta hai.
        </p>
      </section>

      {/* 2. Brand Values (New Section) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-24">
        {[
          { icon: <Zap size={24} />, title: "High Performance", desc: "For extreme workouts" },
          { icon: <ShieldCheck size={24} />, title: "Premium Quality", desc: "Long lasting fabrics" },
          { icon: <Truck size={24} />, title: "Fast Delivery", desc: "Across the country" },
          { icon: <RefreshCcw size={24} />, title: "Easy Returns", desc: "7-day exchange policy" },
        ].map((item, index) => (
          <div key={index} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all group">
            <div className="text-blue-600 mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
            <h3 className="font-bold text-gray-900">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* 3. Philosophy Section (Enhanced with image overlay) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto items-center mb-24">
        <div className="relative overflow-hidden rounded-3xl group">
          <img 
            src="/images.png" 
            alt="Premium Tracksuit" 
            className="w-full h-[500px] object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
            <p className="text-white font-medium italic">"The perfect balance between stretch and strength."</p>
          </div>
        </div>
        
        <div className="space-y-8">
          <h2 className="text-4xl font-bold text-gray-800 leading-tight">Made by Athletes, <br/>For Everyone.</h2>
          <p className="text-lg text-gray-600 italic border-l-4 border-blue-600 pl-4">
            Quality, comfort, and style are at the heart of everything we do. Whether you're hitting the gym or just enjoying a casual weekend.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">01</div>
              <div>
                <h4 className="font-bold">Eco-Friendly Process</h4>
                <p className="text-gray-500 text-sm">Reducing carbon footprint with every stitch.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">02</div>
              <div>
                <h4 className="font-bold">Tailored Fit</h4>
                <p className="text-gray-500 text-sm">Designed to complement every body type.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats & CTA Combined */}
      <section className="max-w-6xl mx-auto relative rounded-[2rem] overflow-hidden bg-gray-900 py-16 px-8 text-center">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Trusted by Thousands of Runners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <p className="text-5xl font-black text-blue-500">10k+</p>
              <p className="text-gray-400 mt-2 uppercase tracking-widest text-xs">Community Members</p>
            </div>
            <div>
              <p className="text-5xl font-black text-blue-500">100%</p>
              <p className="text-gray-400 mt-2 uppercase tracking-widest text-xs">Cotton Comfort</p>
            </div>
            <div>
              <p className="text-5xl font-black text-blue-500">4.9/5</p>
              <p className="text-gray-400 mt-2 uppercase tracking-widest text-xs">Customer Rating</p>
            </div>
          </div>
          <button className="bg-white text-gray-900 px-10 py-4 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105">
            Join the Movement
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;