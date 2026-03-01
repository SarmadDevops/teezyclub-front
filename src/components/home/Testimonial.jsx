// export default function Testimonials() {
//   const testimonials = [
//     {
//       name: "Ali",
//       text: "Best tracksuit I ever bought!"
//     },
//     {
//       name: "Sarah",
//       text: "Premium quality at great price."
//     },
//     {
//       name: "Hamza",
//       text: "Comfortable & stylish."
//     }
//   ];

//   return (
//     <section className="px-6 md:px-12 py-16 bg-white">
//       <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center">
//         What Our Customers Say
//       </h2>

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {testimonials.map((item, index) => (
//           <div
//             key={index}
//             className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center
//                        hover:bg-white hover:shadow-lg transition-all duration-300"
//           >
//             <p className="text-gray-700 italic mb-4 text-sm md:text-base">
//               “{item.text}”
//             </p>

//             <span className="font-bold text-purple-700">
//               — {item.name}
//             </span>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import React from "react";
import { Star } from "lucide-react"; // ← install lucide-react if not already: npm i lucide-react

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali Khan",
      role: "Fitness Enthusiast",
      text: "Best tracksuit I ever bought! Super comfortable and looks premium.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
    {
      name: "Sarah Ahmed",
      role: "Fashion Blogger",
      text: "Premium quality at a great price. Fast delivery too!",
      rating: 4.8,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
    {
      name: "Hamza Malik",
      role: "Daily Customer",
      text: "Really comfortable & stylish. Worth every penny.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces&auto=format",
    },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Real reviews from real people who love our drops.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl p-6 md:p-8 shadow-md border border-gray-100 
                         hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-out"
            >
              {/* Quote icon */}
              <div className="absolute -top-5 left-6 text-6xl text-purple-200 opacity-40 font-serif pointer-events-none">
                “
              </div>

              {/* Stars */}
              <div className="flex items-center justify-center mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={`${
                      i < Math.floor(item.rating)
                        ? "text-yellow-400 fill-yellow-400"
                        : i < item.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm font-medium text-gray-500">
                  {item.rating.toFixed(1)}
                </span>
              </div>

              {/* Testimonial text */}
              <p className="text-gray-700 leading-relaxed text-base mb-6 italic">
                {item.text}
              </p>

              {/* Avatar + Name + Role */}
              <div className="flex items-center gap-4">
              
                <div>
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional: Call to action or trust badge */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm">
            Join 5,000+ happy customers • 4.9 average rating
          </p>
        </div>
      </div>
    </section>
  );
}