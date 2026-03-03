import React from "react";
import { GiTShirt } from "react-icons/gi";
import { FaCouch } from "react-icons/fa";
import { MdConstruction } from "react-icons/md";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";

const features = [
  {
    icon: <GiTShirt className="text-6xl text-indigo-600" />,
    title: "Premium Fabric",
    description: "Soft, breathable blend that feels luxurious and looks elevated.",
  },
  {
    icon: <FaCouch className="text-6xl text-teal-600" />,
    title: "All-Day Comfort",
    description: "Relaxed fit with fleece lining — perfect for any occasion.",
  },
  {
    icon: <MdConstruction className="text-6xl text-amber-600" />,
    title: "Built to Last",
    description: "Reinforced stitching and durable design that holds up wash after wash.",
  },
];

export default function PremiumFeatures() {
  return (
    <section className="px-4 md:px-12 lg:px-20 py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black text-center text-gray-900 mb-12 md:mb-20 tracking-tight">
          Why Our Tracksuits?
        </h2>

        {/* --- Mobile & Tablet Slider (Optimized for Touch) --- */}
        <div className="md:hidden">
          <Swiper
            modules={[Pagination, Autoplay, FreeMode]}
            spaceBetween={20}
            slidesPerView={1.1} // Agla card thoda dikhega taki user ko swipe ka hint mile
            centeredSlides={true}
            grabCursor={true} // Mouse par hand icon, touch par smooth response
            resistanceRatio={0.5} // Edge resistance for better touch feel
            autoplay={{ delay: 2000, disableOnInteraction: false }} // Touch ke baad bhi auto-play chalta rahega
            pagination={{ 
              clickable: true,
              dynamicBullets: true // Mobile par zyada dots hone par ye scale hote hain
            }}
            className="pb-14 !overflow-visible"
          >
            {features.map((feature, index) => (
              <SwiperSlide key={index}>
                <div className="text-center flex flex-col items-center px-6 py-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm active:scale-[0.98] transition-transform duration-200">
                  <div className="mb-6 pointer-events-none">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* --- Desktop View: Grid (Stable) --- */}
        <div className="hidden md:grid grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group flex flex-col items-center p-8 rounded-[2rem] transition-all duration-500 hover:bg-slate-50 border border-transparent hover:border-slate-100"
            >
              <div className="mb-8 transform transition duration-500 group-hover:scale-110 group-hover:-translate-y-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-100 opacity-0 group-hover:opacity-40 blur-3xl rounded-full transition-opacity duration-500"></div>
                  <div className="relative z-10">{feature.icon}</div>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-500 text-lg leading-relaxed max-w-xs">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          background: #d1d5db;
          opacity: 1;
        }
        .swiper-pagination-bullet-active {
          background: #4f46e5 !important;
          width: 20px !important;
          border-radius: 10px !important;
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  );
}