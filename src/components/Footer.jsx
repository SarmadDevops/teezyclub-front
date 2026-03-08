import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Send } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast"; // ✅ import toast

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!email) {
      toast.error("Please enter your email"); // ✅ toaster
      return;
    }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toast.error("Please enter a valid email address");
    return;
  }
    try {
      setLoading(true);

      const res = await axios.post(
        "https://teezy-club-backend.vercel.app/api/newsletter/subscribe",
        { email }
      );

      toast.success(res.data.message); // ✅ success toaster
      setEmail("");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Subscription failed"
      ); // ✅ error toaster
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-black text-white pt-12 md:pt-20 pb-8 border-t border-white/5 font-sans">
      {/* ✅ Toast Container */}
      <Toaster position="top-right" reverseOrder={false} />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-16">

          {/* Brand */}
          <div className="space-y-6 flex flex-col items-center sm:items-start text-center sm:text-left">
            <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-12 md:h-16 w-auto" />
            <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xs">
              Level up your aesthetic with Teezy Club. We define the intersection of elite performance and high-street comfort.
            </p>

            <div className="flex gap-4">
             <a 
  href="https://www.instagram.com/teezyclub.official?igsh=dG11Z3FxbzF1cDgw" 
  target="_blank" 
  rel="noopener noreferrer"
  className="p-2.5 bg-white/5 rounded-full hover:bg-blue-500 transition"
>
  <Instagram size={18} />
</a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-blue-600 transition">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-red-600 transition">
                <Youtube size={18} />
              </a>
            </div>
          </div>

        
          {/* Navigation */}
<div className="flex flex-col items-center sm:items-start text-center sm:text-left">
  <h3 className="text-[12px] font-black uppercase tracking-[0.4em] mb-8 text-blue-500">
    Navigation
  </h3>
  <ul className="space-y-4">
    {["Home", "Shop", "Size Guide", "About Us", "Contact"].map((item) => (
      <li key={item} className="group overflow-hidden">
        <Link
          to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
          className="relative text-gray-400 hover:text-white text-sm font-medium transition-all duration-300 flex items-center group-hover:translate-x-2"
        >
          {/* Chhota Dot jo sirf hover par dikhega */}
          <span className="w-0 h-[2px] bg-blue-500 mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
          
          <span className="relative">
            {item}
            {/* Underline Animation */}
            <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
</div>
          {/* Support */}
       {/* Support */}
<div className="flex flex-col items-center sm:items-start text-center sm:text-left">
  <h3 className="text-[12px] font-black uppercase tracking-[0.4em] mb-8 text-blue-500">
    Support
  </h3>
  <ul className="space-y-4">
    {[
      { label: "info@teezyclub.com", href: "mailto:info@teezyclub.com", type: "a" },
      { label: "+92 300 1234567", href: "tel:+923001234567", type: "a" },
      { label: "Shipping & Returns", to: "/shipping-return", type: "link" },
      { label: "Privacy Policy", to: "/privacy-policy", type: "link" },
    ].map((item, idx) => (
      <li key={idx} className="group overflow-hidden">
        {item.type === "a" ? (
          <a
            href={item.href}
            className="relative text-gray-400 hover:text-white text-sm font-medium transition-all duration-300 flex items-center group-hover:translate-x-2"
          >
            {/* Blue Indicator Line */}
            <span className="w-0 h-[2px] bg-blue-500 mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
            <span className="relative">
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </span>
          </a>
        ) : (
          <Link
            to={item.to}
            className="relative text-gray-400 hover:text-white text-sm font-medium transition-all duration-300 flex items-center group-hover:translate-x-2"
          >
            {/* Blue Indicator Line */}
            <span className="w-0 h-[2px] bg-blue-500 mr-0 transition-all duration-300 group-hover:w-3 group-hover:mr-2"></span>
            <span className="relative">
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
            </span>
          </Link>
        )}
      </li>
    ))}
  </ul>
</div>

          {/* Newsletter */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-4 text-blue-400">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-6">Join the club for early access to drops.</p>

            <div className="relative w-full max-w-sm">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-5 pr-14 text-xs focus:outline-none focus:border-blue-500"
              />

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-blue-600 hover:bg-blue-500 px-4 rounded-lg transition flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-xs">
            © 2026 Teezy Club. Engineered for Greatness.
          </p>
        </div>

      </div>
    </footer>
  );
}


