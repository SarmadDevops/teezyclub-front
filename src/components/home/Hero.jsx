import { Link } from "react-router-dom";

export default function Hero() {
  const mainImg = "/shop1.png";

  return (
    <section className="relative min-h-screen 2xl:min-h-[85vh] 2xl:max-h-[1000px] flex items-center justify-center bg-white text-neutral-800 px-6 py-12 lg:py-20 overflow-hidden">

      {/* BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[400px] h-[400px] 2xl:w-[600px] 2xl:h-[600px] bg-purple-100/50 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] 2xl:w-[700px] 2xl:h-[700px] bg-blue-50/40 blur-[150px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl 2xl:max-w-[1600px] mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-16 2xl:gap-24 items-center">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-5 space-y-8 2xl:space-y-12 order-1 text-center lg:text-left">

          <div className="space-y-4 2xl:space-y-6">

            {/* Small Label */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <span className="w-10 h-[2px] bg-purple-600 2xl:w-16"></span>
              <span className="text-[10px] 2xl:text-[12px] font-bold tracking-[0.4em] uppercase text-purple-600">
                Performance Drop / 2024
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-neutral-800">
              Elite <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-indigo-500 italic">
                Tracksuits
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 text-gray-500 text-sm md:text-base 2xl:text-lg font-light max-w-sm 2xl:max-w-md mx-auto lg:mx-0 leading-relaxed">
              Designed for <span className="text-neutral-800 font-semibold">movement</span>. 
              Built for <span className="text-neutral-800 font-semibold">performance</span>. 
              Crafted to deliver unmatched comfort, flexibility, and durability — 
              whether you're training hard or styling effortlessly.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
            
            <Link 
              to="/shop" 
              className="w-full sm:w-auto text-center px-10 py-4 2xl:px-14 2xl:py-6 bg-purple-700 text-white text-[11px] 2xl:text-[13px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all duration-300 shadow-xl"
            >
              Shop Tracksuits
            </Link>
            
            <Link 
              to="/about" 
              className="group flex items-center gap-3 border-b border-neutral-300 pb-1 hover:border-purple-600 transition-all"
            >
              <span className="text-[11px] 2xl:text-[13px] font-black uppercase tracking-widest">
                Our Craft
              </span>
            </Link>
          </div>
        </div>

        {/* IMAGE CONTENT */}
        <div className="lg:col-span-7 relative w-full h-[400px] sm:h-[500px] lg:h-[550px] 2xl:h-[700px] order-2">
          
          {/* Main Image */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[70%] lg:w-[80%] 2xl:w-[85%] h-full z-20">
            <div className="relative w-full h-full overflow-hidden rounded-[2rem] 2xl:rounded-[3rem] border border-neutral-100 bg-neutral-50/50 shadow-2xl transition-transform duration-700 hover:scale-[1.01]">
              
              <img 
                src={mainImg} 
                alt="Premium Tracksuit" 
                className="w-full h-full object-contain p-6 sm:p-10 2xl:p-16" 
              />

              {/* Stock Badge */}
              <div className="absolute bottom-6 left-6 2xl:bottom-10 2xl:left-10 flex items-center gap-3">
                <span className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="bg-white/90 px-4 py-1.5 rounded-full text-[10px] 2xl:text-[12px] font-bold uppercase tracking-tighter border border-neutral-200">
                  In Stock Now
                </span>
              </div>
            </div>
          </div>

          {/* Floating Detail 1 */}
          <div className="absolute top-4 left-0 w-32 h-32 2xl:w-44 2xl:h-44 z-30 hidden md:block group">
            <div className="w-full h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white rotate-[-8deg] group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <img 
                src={mainImg} 
                alt="Tracksuit Detail" 
                className="w-full h-full object-cover" 
                style={{ objectPosition: "center 15%" }} 
              />
            </div>
          </div>

          {/* Floating Detail 2 */}
          <div className="absolute bottom-8 right-0 w-40 h-52 2xl:w-56 2xl:h-72 z-30 hidden md:block group">
            <div className="w-full h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white rotate-[6deg] group-hover:rotate-0 transition-all duration-500 shadow-lg">
              <img 
                src={mainImg} 
                alt="Tracksuit Detail" 
                className="w-full h-full object-cover" 
                style={{ objectPosition: "center 85%" }} 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

