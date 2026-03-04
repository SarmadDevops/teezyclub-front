import React from "react";
import { Star, Quote } from "lucide-react";
// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali Khan",
      role: "Fitness Enthusiast",
      text: "Best tracksuit I ever bought! Super comfortable and looks premium. The fit is just perfect for my gym sessions.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
    {
      name: "Sarah Ahmed",
      role: "Fashion Blogger",
      text: "Premium quality at a great price. Fast delivery too! I've styled it for both workouts and casual outings.",
      rating: 4.8,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
    {
      name: "Hamza Malik",
      role: "Daily Customer",
      text: "Really comfortable & stylish. Worth every penny. The fabric doesn't lose its shape even after multiple washes.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
  ];

  return (
    <section className="px-4 md:px-12 lg:px-20 py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight">
            What Our <span className="text-purple-600">Customers</span> Say
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Real reviews from real people who love our drops.
          </p>
        </div>

        {/* --- Mobile & Tablet: Touch Slider --- */}
        <div className="lg:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-14 !overflow-visible"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center touch-pan-y">
                <Quote size={40} className="text-black mb-4 fill-black opacity-100" />
                  
                  {/* Avatar */}
                 

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={`${i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                    ))}
                  </div>

                  <p className="text-gray-700 italic text-lg leading-relaxed mb-6">"{item.text}"</p>
                  
                  <h4 className="font-bold text-gray-900 text-xl">{item.name}</h4>
                  <p className="text-indigo-600 font-medium text-sm">{item.role}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* --- Desktop View: Stable Grid --- */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex items-center gap-4 mb-6">
               
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{item.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={`${i < Math.floor(item.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed italic">"{item.text}"</p>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white shadow-sm rounded-full border border-gray-100">
            <div className="flex -space-x-2">
              {testimonials.map((t, i) => (
                <img key={i} src={t.avatar} className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
              ))}
            </div>
            <p className="text-gray-600 text-sm font-medium">
              Join <span className="text-gray-900 font-bold">5,000+</span> happy customers
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet-active {
          background: #4f46e5 !important;
          width: 25px !important;
          border-radius: 5px !important;
        }
      `}</style>
    </section>
  );
}