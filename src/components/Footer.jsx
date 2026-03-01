import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12 md:pt-20 pb-8 border-t border-white/5 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-16">
          
          {/* Brand Identity - Mobile centered, Desktop left */}
          <div className="space-y-6 flex flex-col items-center sm:items-start text-center sm:text-left">
            <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-12 md:h-16 w-auto" />
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xs">
              Level up your aesthetic with Teezy Club. We define the intersection of elite performance and high-street comfort.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-blue-500 hover:scale-110 transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-blue-600 hover:scale-110 transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-red-600 hover:scale-110 transition-all duration-300">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links - Mobile 2-column support */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-6 md:mb-8 text-blue-400">Navigation</h3>
            <ul className="space-y-3">
              {['Home', 'Shop', 'Size Guide', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-gray-400 hover:text-white text-sm md:text-base font-medium transition-colors duration-300 flex items-center group justify-center sm:justify-start"
                  >
                    <span className="hidden sm:block w-0 group-hover:w-4 h-[1px] bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-6 md:mb-8 text-blue-400">Support</h3>
            <ul className="space-y-5">
              <li className="flex flex-col gap-1">
                <span className="text-white font-bold uppercase text-[9px] tracking-widest opacity-60">Email Us</span>
                <a href="mailto:info@teezyclub.com" className="text-gray-400 hover:text-white text-sm md:text-base transition-colors truncate">info@teezyclub.com</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-white font-bold uppercase text-[9px] tracking-widest opacity-60">Call Now</span>
                <a href="tel:+923001234567" className="text-gray-400 hover:text-white text-sm md:text-base transition-colors">+92 300 1234567</a>
              </li>
              <li className="text-gray-400 hover:text-white cursor-pointer text-sm md:text-base transition-colors">Shipping & Returns</li>
              <li className="text-gray-400 hover:text-white cursor-pointer text-sm md:text-base transition-colors">Privacy Policy</li>
            </ul>
          </div>

          {/* Newsletter - Focus on width on mobile */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-4 text-blue-400">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-6">Join the club for early access to drops.</p>
            <div className="relative w-full max-w-sm">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-5 pr-14 text-xs focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-gray-600"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-blue-600 hover:bg-blue-500 px-4 rounded-lg transition-all active:scale-95 flex items-center justify-center">
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] text-center md:text-left">
              © 2026 Teezy Club. Engineered for Greatness.
            </p>
            <div className="flex gap-6 text-gray-500 text-[9px] font-bold uppercase tracking-widest">
              <span className="hover:text-white cursor-pointer transition">Terms</span>
              <span className="hover:text-white cursor-pointer transition">Cookies</span>
              <span className="hover:text-white cursor-pointer transition">Security</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}