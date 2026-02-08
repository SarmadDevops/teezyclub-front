// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white py-8 mt-16">
//       <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
//         <div>
//           <h3 className="font-bold text-lg mb-2">Men’s Tracksuits</h3>
//           <p>Premium tracksuits for sports, gym & casual wear.</p>
//         </div>
//         <div>
//           <h3 className="font-bold text-lg mb-2">Quick Links</h3>
//           <ul>
//             <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
//             <li><Link to="/shop" className="hover:text-blue-400 transition">Shop</Link></li>
//             <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
//             <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
//           </ul>
//         </div>
//         <div>
//           <h3 className="font-bold text-lg mb-2">Contact</h3>
//           <p>Email: info@tracksuits.com</p>
//           <p>Phone: +92 300 1234567</p>
//         </div>
//       </div>
//       <p className="text-center mt-6 text-gray-400">&copy; 2026 Men’s Tracksuits. All rights reserved.</p>
//     </footer>
//   );
// }
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-[100rem] mx-auto px-6 md:px-12 xl:px-20">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 xl:gap-24">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-16 xl:h-20 w-auto" />
            <p className="text-gray-400 text-sm xl:text-lg leading-relaxed max-w-sm">
              Level up your aesthetic with Teezy Club. We define the intersection of elite performance and high-street comfort.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-blue-500 transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-blue-600 transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-red-600 transition-all duration-300">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs xl:text-sm font-black uppercase tracking-[0.3em] mb-8 text-blue-400">Navigation</h3>
            <ul className="space-y-4">
              {['Home', 'Shop', 'Size Guide', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-gray-400 hover:text-white text-sm xl:text-base font-medium transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-xs xl:text-sm font-black uppercase tracking-[0.3em] mb-8 text-blue-400">Support</h3>
            <ul className="space-y-4 text-gray-400 text-sm xl:text-base">
              <li className="flex flex-col">
                <span className="text-white font-bold uppercase text-[10px] tracking-widest">Email Us</span>
                <a href="mailto:info@teezyclub.com" className="hover:text-white transition">info@teezyclub.com</a>
              </li>
              <li className="flex flex-col">
                <span className="text-white font-bold uppercase text-[10px] tracking-widest">Call Now</span>
                <a href="tel:+923001234567" className="hover:text-white transition">+92 300 1234567</a>
              </li>
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Newsletter - Extra impact on XL */}
          <div className="space-y-6">
            <h3 className="text-xs xl:text-sm font-black uppercase tracking-[0.3em] mb-2 text-blue-400">Newsletter</h3>
            <p className="text-gray-400 text-sm xl:text-base">Join the club for early access to drops.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-white/5 border border-white/10 rounded-lg py-4 px-5 text-xs xl:text-sm focus:outline-none focus:border-blue-500 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 px-4 rounded-md transition-all">
                <Send size={18} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] xl:text-xs font-bold uppercase tracking-[0.4em]">
            © 2026 Teezy Club. Engineered for Greatness.
          </p>
        
        </div>
      </div>
    </footer>
  );
}