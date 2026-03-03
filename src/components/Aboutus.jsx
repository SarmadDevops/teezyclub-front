import React from "react";
import { Truck, ShieldCheck, Zap, RefreshCcw, ArrowRight } from "lucide-react";
// Swiper components and styles
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const AboutUs = () => {
  const features = [
    { icon: <Zap size={28} />, title: "High Performance", desc: "Engineered for extreme workouts and daily movement." },
    { icon: <ShieldCheck size={28} />, title: "Premium Quality", desc: "Ultra-durable fabrics that maintain shape over time." },
    { icon: <Truck size={28} />, title: "Fast Delivery", desc: "Express shipping options available across the country." },
    { icon: <RefreshCcw size={28} />, title: "Easy Returns", desc: "Hassle-free 7-day exchange policy for your peace of mind." },
  ];

  return (
    <div className="bg-white py-12 sm:py-20 px-4 overflow-hidden selection:bg-blue-100">
      
      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative max-w-7xl mx-auto text-center mb-24 lg:mb-32">
        {/* Background Decorative Blur */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-80 bg-blue-100 rounded-full blur-[120px] opacity-40 -z-10"></div>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 mb-6 border border-blue-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest">Our Journey</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 mt-4 mb-8 tracking-tight leading-[1.1]">
          Redefining the <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
            Performance Standard.
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-medium">
          We don’t just manufacture apparel — we engineer confidence.
          Every stitch is a promise of durability and modern aesthetics.
        </p>
      </section>

      {/* ---------------- FEATURES SLIDER (Mobile) / GRID (Desktop) ---------------- */}
      <section className="max-w-7xl mx-auto mb-28">
        {/* Mobile & Tablet Slider */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1.2}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.2, centeredSlides: false },
            }}
            className="pb-14 !overflow-visible"
          >
            {features.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="h-full p-8 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="w-14 h-14 flex items-center justify-center bg-white rounded-2xl text-blue-600 shadow-sm mb-6">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-white rounded-3xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 group cursor-default"
            >
              <div className="w-14 h-14 flex items-center justify-center bg-blue-50 text-blue-600 rounded-2xl mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- PHILOSOPHY SECTION ---------------- */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 max-w-7xl mx-auto items-center mb-32">
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-100 rounded-full -z-10 animate-pulse"></div>
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img
              src="/look.png" // Apni image path check karlein
              alt="Elite Athlete"
              className="w-full h-[450px] lg:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-6 left-6 right-6 p-6 backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl">
              <p className="text-white text-lg font-medium italic">
                "Engineered for the 1% who never stop pushing."
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="space-y-4">
            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-[1.1]">
              Built by Athletes, <br />
              <span className="text-blue-600 font-outline-2">Proven in Heat.</span>
            </h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
          </div>

          <p className="text-lg text-slate-600 leading-relaxed">
            We believe that your gear should be the last thing you worry about. Our fabrics undergo stress tests that mimic professional sports conditions.
          </p>

          <div className="space-y-6">
            {[
              { id: "01", t: "Eco-Conscious Fabric", d: "Recycled polymers with zero-dye waste technology." },
              { id: "02", t: "Anatomical Fit", d: "Laser-cut patterns that move like a second skin." }
            ].map((point, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-slate-900 text-white font-bold group-hover:bg-blue-600 transition-colors">
                  {point.id}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">{point.t}</h4>
                  <p className="text-slate-500">{point.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA SECTION ---------------- */}
     <section className="max-w-6xl mx-auto bg-gray-950 rounded-[2rem] sm:rounded-[3rem] py-16 sm:py-24 px-6 sm:px-10 text-center text-white">
        
        <h2 className="text-2xl sm:text-4xl font-bold mb-6">
          Elevate Your Performance.
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-10 text-sm sm:text-base">
          Join a community driven by discipline, ambition, and excellence.
          Your next level starts with the right gear.
        </p>

        <button className="bg-blue-600 px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold hover:bg-blue-700 transition-all">
          Shop the Collection
        </button>
      </section>
    </div>
  );
};

export default AboutUs;