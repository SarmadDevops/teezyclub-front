import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-center items-center px-6 py-20 text-center  
      bg-gradient-to-br from-purple-800 via-purple-700/80 to-pink-700/90 overflow-hidden text-white">

      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

      <div className="absolute top-10 left-10 w-24 h-24 md:w-32 md:h-32 bg-purple-400 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 md:right-20 w-32 h-32 md:w-48 md:h-48 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>

      <div className="relative z-10 space-y-6 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 via-white to-pink-300 leading-tight">
          Upgrade Your <br className="hidden md:block" /> Tracksuit Game
        </h1>

        <p className="text-base sm:text-lg md:text-2xl max-w-xl mx-auto opacity-90">
          Premium comfort for gym, sports, and casual wear.
        </p>

        {/* BUTTON + ARROW */}
        <div className="pt-4 flex flex-col items-center gap-3">
          <Link
            to="/shop"
            className="inline-block bg-white text-purple-900 font-bold px-8 py-3 md:px-10 md:py-4 rounded-full hover:scale-105 hover:shadow-xl transition-all active:scale-95"
          >
            Shop Now
          </Link>

          {/* ↓ Arrow EXACTLY under button */}
          <span className="text-3xl animate-bounce leading-none">↓</span>
        </div>
      </div>
    </section>
  );
}
