import { Link } from "react-router-dom";

export default function Hero() {
  const mainImg = "/shop1.png"; 

  return (
    // CAMBIO: max-h-[900px] para que en pantallas gigantes no se haga infinito verticalmente
    <section className="relative min-h-screen 2xl:min-h-[85vh] 2xl:max-h-[1000px] flex items-center justify-center bg-white text-black px-6 py-12 lg:py-20 overflow-hidden">
      
      {/* BACKGROUND ELEMENTS - Escala mejorada para XL */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-5%] left-[-5%] w-[400px] h-[400px] 2xl:w-[600px] 2xl:h-[600px] bg-purple-100/50 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] 2xl:w-[700px] 2xl:h-[700px] bg-blue-50/40 blur-[150px] rounded-full"></div>
      </div>

      {/* Container con max-w-screen-2xl para que en monitores gigantes no se pegue a los bordes */}
      <div className="relative z-10 max-w-7xl 2xl:max-w-[1600px] mx-auto flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-16 2xl:gap-24 items-center">
        
        {/* LEFT CONTENT */}
        <div className="lg:col-span-5 space-y-8 2xl:space-y-12 order-1 text-center lg:text-left">
          <div className="space-y-4 2xl:space-y-6">
            <div className="flex items-center gap-3 justify-center lg:justify-start group">
              <span className="w-10 h-[2px] bg-purple-600 2xl:w-16"></span>
              <span className="text-[10px] 2xl:text-[12px] font-bold tracking-[0.4em] uppercase text-purple-600">Drop 01 / 2024</span>
            </div>
            
            {/* Texto gigante para pantallas 2XL */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl font-black uppercase tracking-tighter leading-[0.85]">
              Vantage <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-neutral-800 to-neutral-400 italic">Series</span>
            </h1>
            
            <p className="mt-4 text-gray-600 text-sm md:text-base 2xl:text-lg font-light max-w-sm 2xl:max-w-md mx-auto lg:mx-0 leading-relaxed">
              Engineering high-performance textiles with <span className="text-black font-medium">brutalist aesthetics</span>. Engineered for the modern nomad.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-4">
            <Link 
              to="/shop" 
              className="w-full sm:w-auto text-center px-10 py-4 2xl:px-14 2xl:py-6 bg-black text-white text-[11px] 2xl:text-[13px] font-black uppercase tracking-widest hover:bg-purple-700 transition-all duration-300 shadow-xl"
            >
              Explore Drop
            </Link>
            
            <Link to="/about" className="group flex items-center gap-3 border-b border-black/10 pb-1 hover:border-purple-600 transition-all">
              <span className="text-[11px] 2xl:text-[13px] font-black uppercase tracking-widest">The Blueprint</span>
            </Link>
          </div>
        </div>

        {/* IMAGE CONTENT - Más grande en 2XL */}
        <div className="lg:col-span-7 relative w-full h-[400px] sm:h-[500px] lg:h-[550px] 2xl:h-[700px] order-2">
          
          {/* Main Hero Image */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[70%] lg:w-[80%] 2xl:w-[85%] h-full z-20">
            <div className="relative w-full h-full overflow-hidden rounded-[2rem] 2xl:rounded-[3rem] border border-neutral-100 bg-neutral-50/50 shadow-2xl transition-transform duration-700 hover:scale-[1.01]">
              <img 
                src={mainImg} 
                alt="Main Product" 
                className="w-full h-full object-contain p-6 sm:p-10 2xl:p-16" 
              />
              
              <div className="absolute bottom-6 left-6 2xl:bottom-10 2xl:left-10 flex items-center gap-3">
                <span className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="bg-white/90 px-4 py-1.5 rounded-full text-[10px] 2xl:text-[12px] font-bold uppercase tracking-tighter border border-neutral-200">In Stock Now</span>
              </div>
            </div>
          </div>

          {/* Floating Details - Posicionamiento optimizado para XL */}
          <div className="absolute top-4 left-0 w-32 h-32 2xl:w-44 2xl:h-44 z-30 hidden md:block group">
             <div className="w-full h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white rotate-[-8deg] group-hover:rotate-0 transition-all duration-500 shadow-lg">
                <img src={mainImg} alt="Detail" className="w-full h-full object-cover" style={{ objectPosition: 'center 15%' }} />
             </div>
          </div>

          <div className="absolute bottom-8 right-0 w-40 h-52 2xl:w-56 2xl:h-72 z-30 hidden md:block group">
             <div className="w-full h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white rotate-[6deg] group-hover:rotate-0 transition-all duration-500 shadow-lg">
                <img src={mainImg} alt="Detail" className="w-full h-full object-cover" style={{ objectPosition: 'center 85%' }} />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}