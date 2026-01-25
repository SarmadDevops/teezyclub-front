import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
  User,
  Home,
  ShoppingCart,
  Ruler,
  Info,
  Mail,
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/Home", icon: Home },
  { name: "Shop", path: "/shop", icon: ShoppingCart },
  { name: "Size Guide", path: "/size-guide", icon: Ruler },
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/Home" className="flex items-center gap-2">
           <img
  src="/teezyclublogo.webp"
  alt="Teezy Club"
  className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain"
/>

          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map(({ name, path }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`relative text-xs font-bold tracking-[0.25em] uppercase transition-colors
                    ${
                      active
                        ? "text-blue-400"
                        : "text-gray-400 hover:text-white"
                    }`}
                >
                  {name}
                  {active && (
                    <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-400 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-2 md:gap-4">
            
            <IconBtn icon={<ShoppingBag size={20} />} badge="0" />

            {/* MOBILE MENU */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden p-2 rounded-lg bg-white/5 text-blue-400"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE SIDEBAR ================= */}
      <div
        className={`fixed inset-0 z-[100] transition ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* OVERLAY */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/80 transition-opacity ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* SIDEBAR */}
        <aside
          className={`absolute left-0 top-0 h-full w-[80%] max-w-[320px] bg-gray-950 border-r border-white/10 transform transition-transform duration-300 ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
          <img
  src="/teezyclublogo.webp"
  alt="Teezy Club"
  className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain"
/>

            <button onClick={() => setOpen(false)}>
              <X className="text-gray-400 hover:text-white" />
            </button>
          </div>

          {/* LINKS */}
          <div className="py-6">
            {navLinks.map(({ name, path, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-4 px-6 py-4 text-sm font-bold tracking-widest uppercase transition
                    ${
                      active
                        ? "text-blue-400 bg-blue-400/10 border-l-4 border-blue-400"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  <Icon size={18} />
                  {name}
                </Link>
              );
            })}
          </div>

          {/* FOOTER */}
          <div className="absolute bottom-0 w-full p-6 border-t border-white/10">
            <Link
              to="/account"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-3 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition"
            >
              <User size={18} />
              Account
            </Link>

            <p className="mt-4 text-[10px] text-gray-600 text-center tracking-[0.3em] uppercase">
              Teezy Club © 2026
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

/* ---------- Reusable Icon Button ---------- */
function IconBtn({ icon, badge }) {
  return (
    <button className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition">
      {icon}
      {badge && (
        <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}
