// import { Link } from "react-router-dom";

// export default function Hero() {
//   return (
//     <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-center items-center px-6 py-20 text-center  
//       bg-gradient-to-br from-purple-800 via-purple-700/80 to-pink-700/90 overflow-hidden text-white">

//       <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

//       <div className="absolute top-10 left-10 w-24 h-24 md:w-32 md:h-32 bg-purple-400 rounded-full opacity-30 animate-pulse"></div>
//       <div className="absolute bottom-20 right-10 md:right-20 w-32 h-32 md:w-48 md:h-48 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>

//       <div className="relative z-10 space-y-6 max-w-4xl">
//         <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-white to-pink-300 leading-tight">
//           Upgrade Your <br className="hidden md:block" /> Tracksuit Game
//         </h1>

//         <p className="text-base sm:text-lg md:text-2xl max-w-xl mx-auto opacity-90">
//           Premium comfort for gym, sports, and casual wear.
//         </p>

//         {/* BUTTON + ARROW */}
//         <div className="pt-4 flex flex-col items-center gap-3">
//           <Link
//             to="/shop"
//             className="inline-block bg-white text-purple-900 font-bold px-8 py-3 md:px-10 md:py-4 rounded-full hover:scale-105 hover:shadow-xl transition-all active:scale-95"
//           >
//             Shop Now
//           </Link>

//           {/* ↓ Arrow EXACTLY under button */}
//           <span className="text-3xl animate-bounce leading-none">↓</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// import { Link } from "react-router-dom";

// export default function Hero() {
//   return (
//     <section className="relative min-h-screen flex items-center justify-center px-6 py-12 bg-[#0f0f0f] overflow-hidden text-white">
      
//       {/* Background Stylings */}
//       <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
//         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"></div>
//         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-600/20 blur-[120px] rounded-full"></div>
//       </div>

//       {/* Main Container */}
//       <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
//         {/* LEFT SIDE: Content */}
//         <div className="space-y-6 text-center lg:text-left order-2 lg:order-1">
//           <div className="inline-block px-4 py-1 rounded-full border border-purple-500/50 bg-purple-500/10 text-purple-300 text-sm font-medium tracking-widest uppercase mb-4">
//             New Season 2024
//           </div>
          
//           <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9]">
//              Upgrade Your <span className="text-purple-500"> Track Suit Game</span> <br /> 
           
//           </h2>

//           <p className="text-gray-400 text-lg md:text-xl max-w-md mx-auto lg:mx-0 font-light leading-relaxed">
//             Experience the perfect blend of high-performance fabric and urban aesthetics. Built for the bold.
//           </p>

//           <div className="pt-6 flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
//             <Link
//               to="/shop"
//               className="group relative px-8 py-4 bg-white text-black font-black uppercase tracking-widest overflow-hidden transition-all hover:pr-12"
//             >
//               <span className="relative z-10">Shop Now</span>
//               <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">
//                 →
//               </span>
//             </Link>
            
//             <button className="flex items-center gap-3 font-semibold text-sm uppercase tracking-widest hover:text-purple-400 transition-colors">
//               <span className="w-12 h-[1px] bg-white/30"></span>
//               View Lookbook
//             </button>
//           </div>
//         </div>

//         {/* RIGHT SIDE: Product Image with Effects */}
//         <div className="relative order-1 lg:order-2 flex justify-center">
          
//           {/* Large Background Text (Behind Image) */}
//           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none">
//             <h2 className="text-[12rem] md:text-[20rem] font-black text-white/[0.03] leading-none uppercase">
//               TEEZY
//             </h2>
//           </div>

//           {/* Floating Badge */}
//           <div className="absolute top-10 right-0 md:right-10 z-20 animate-bounce">
//             <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl rotate-12 shadow-2xl">
//               <p className="text-xs font-bold uppercase tracking-tighter">Premium Quality</p>
//               <p className="text-lg font-black text-yellow-400">100% Cotton</p>
//             </div>
//           </div>

//           <div className="absolute bottom-10 left-0 z-20 hidden md:block">
//             <div className="bg-purple-600 p-4 rounded-full shadow-2xl hover:scale-110 transition-transform cursor-pointer">
//               <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Comfort Fit</p>
//             </div>
//           </div>

//           {/* Product Image */}
//           <img 
//             src="/teezy1.webp" 
//             alt="Premium Tracksuit"
//             className="relative z-10 w-[80%] md:w-full max-w-[500px] object-contain drop-shadow-[0_50px_50px_rgba(168,85,247,0.4)]"
//           />
//         </div>

//       </div>

//       {/* Bottom Scroll Indicator */}
//       <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 opacity-30">
//         <span className="text-[10px] uppercase tracking-[0.3em] rotate-90 mb-8">Scroll</span>
//         <div className="w-[1px] h-12 bg-white"></div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";

export default function Hero() {
  const mainImg = "/hero1.png"; 

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#080808] text-white px-6 py-20 overflow-hidden">
      
      {/* Background Subtle Glows */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT: Clean Typography */}
        <div className="lg:col-span-5 space-y-8 order-2 lg:order-1 text-center lg:text-left">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-10 h-[1px] bg-purple-500"></span>
              <span className="text-[10px] font-black tracking-[0.5em] uppercase text-purple-400">Premium Fit</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tight leading-tight">
              Upgrade Your <br /> 
              <span className="text-gray-500 italic">TrackSuit</span>
            </h1>
            <p className="mt-6 text-gray-400 text-sm md:text-base font-medium max-w-sm mx-auto lg:mx-0 leading-relaxed opacity-80">
              Crafted with high-density cotton and reinforced stitching. 
              The ultimate uniform for the modern street pioneer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
            <Link to="/shop" className="px-10 py-4 bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all duration-500 rounded-full">
              Shop Now
            </Link>
           <Link to="/about">
            <button className="text-[10px] font-black uppercase tracking-widest border-b-2 border-white/10 pb-1 hover:border-purple-500 transition-all">
              Details
            </button>
           </Link>
          </div>
        </div>

        {/* RIGHT: The Deconstructed Image Layout */}
        <div className="lg:col-span-7 relative grid grid-cols-2 gap-4 h-[500px] md:h-[650px] order-1 lg:order-2">
          
          {/* 1. THE FULL LOOK (Tall Frame) */}
          <div className="relative row-span-2 group overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/40">
            <img 
              src={mainImg} 
              alt="Full Outfit" 
              className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
              Full Look
            </div>
          </div>

          {/* 2. THE FOCUS: TOP/CHEST (Square Frame) */}
          <div className="relative group overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/40 h-full">
            <img 
              src={mainImg} 
              alt="Chest Detail" 
              className="w-full h-full object-cover object-top p-2 group-hover:scale-110 transition-transform duration-700" 
              style={{ objectPosition: 'center 10%' }} // Adjust this to show the chest
            />
            <div className="absolute top-4 right-4 bg-white text-black px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest">
              Upper Body
            </div>
          </div>

          {/* 3. THE FOCUS: LEGS (Square Frame) */}
          <div className="relative group overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/40 h-full">
            <img 
              src={mainImg} 
              alt="Leg Detail" 
              className="w-full h-full object-cover object-bottom p-2 group-hover:scale-110 transition-transform duration-700" 
              style={{ objectPosition: 'center 90%' }} // Adjust this to show the legs
            />
            <div className="absolute bottom-4 right-4 bg-purple-600 px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest">
              Bottom Fit
            </div>
          </div>

          {/* Background Highlight Circle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-purple-600/5 blur-[100px] -z-10 rounded-full"></div>
        </div>

      </div>
    </section>
  );
}