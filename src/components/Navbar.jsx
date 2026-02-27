// import { useState, useEffect, useRef } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Menu,
//   X,
//   ShoppingBag,
//   Home,
//   ShoppingCart,
//   Ruler,
//   Info,
//   Mail,
//   User,
//   Trash2,
//   Plus,
//   Minus,
//   ArrowRight,
// } from "lucide-react";
// import { useCart } from "../context/CartContext";

// const navLinks = [
//   { name: "Home", path: "/Home", icon: Home },
//   { name: "Shop", path: "/shop", icon: ShoppingCart },
//   { name: "Size Guide", path: "/size-guide", icon: Ruler },
//   { name: "About", path: "/about", icon: Info },
//   { name: "Contact", path: "/contact", icon: Mail },
// ];

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [menuMounted, setMenuMounted] = useState(false);
//   const [bagMounted, setBagMounted] = useState(false);

//   const {
//     cart,
//     isBagOpen,
//     setIsBagOpen,
//     removeFromCart,
//     backupCart,
//     clearCart,
//     updateQuantity,
//   } = useCart();

//   const location = useLocation();
//   const isDetailinfoPage = location.pathname === "/information";

//   // ── Mount/unmount helpers for smooth enter/exit animations ──
//   // Mobile menu
//   useEffect(() => {
//     if (menuOpen) {
//       setMenuMounted(true);
//     } else {
//       const t = setTimeout(() => setMenuMounted(false), 400);
//       return () => clearTimeout(t);
//     }
//   }, [menuOpen]);

//   // Shopping bag
//   useEffect(() => {
//     if (isBagOpen) {
//       setBagMounted(true);
//     } else {
//       const t = setTimeout(() => setBagMounted(false), 400);
//       return () => clearTimeout(t);
//     }
//   }, [isBagOpen]);

//   // ── Scroll lock ──
//   useEffect(() => {
//     document.body.style.overflow = menuOpen || isBagOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [menuOpen, isBagOpen]);

//   // ── Close on route change ──
//   useEffect(() => {
//     setMenuOpen(false);
//     setIsBagOpen(false);
//   }, [location.pathname]);

//   const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
//   const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

//   return (
//     <>
//       {/* ───────────────── NAVBAR ───────────────── */}
//       <nav className="sticky top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
//         <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">

//           {/* Logo */}
//           <Link to="/Home" className="flex items-center transition-transform active:scale-95 shrink-0">
//             <img
//               src="/teezyclublogo.webp"
//               alt="Teezy Club"
//               className="h-10 sm:h-12 md:h-16 w-auto object-contain"
//             />
//           </Link>

//           {/* Desktop Nav */}
//           {!isDetailinfoPage && (
//             <div className="hidden md:flex items-center gap-8 lg:gap-10">
//               {navLinks.map(({ name, path }) => {
//                 const active = location.pathname === path;
//                 return (
//                   <Link
//                     key={path}
//                     to={path}
//                     className={`relative text-[11px] lg:text-[12px] font-bold tracking-[0.15em] uppercase transition-colors duration-200
//                       ${active ? "text-purple-600" : "text-gray-500 hover:text-gray-900"}`}
//                   >
//                     {name}
//                     {/* Active underline — sits right below text, not floating */}
//                     <span
//                       className={`absolute left-0 -bottom-1 h-[2px] bg-purple-600 transition-all duration-300
//                         ${active ? "w-full opacity-100" : "w-0 opacity-0"}`}
//                     />
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           {/* Right icons */}
//           <div className="flex items-center gap-1 md:gap-3">
//             {/* Bag button */}
//             <button
//               onClick={() => setIsBagOpen(true)}
//               aria-label="Open shopping bag"
//               className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-all active:scale-90"
//             >
//               <ShoppingBag size={22} strokeWidth={2} />
//               {totalItems > 0 && (
//                 <span className="absolute -top-0.5 -right-0.5 bg-purple-600 text-white text-[9px] h-[18px] min-w-[18px] px-[3px] rounded-full flex items-center justify-center font-black shadow border-2 border-white leading-none">
//                   {totalItems > 99 ? "99+" : totalItems}
//                 </span>
//               )}
//             </button>

//             {/* Hamburger — mobile only, not on info page */}
//             {!isDetailinfoPage && (
//               <button
//                 onClick={() => setMenuOpen(true)}
//                 aria-label="Open menu"
//                 className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all active:scale-90"
//               >
//                 <Menu size={24} />
//               </button>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* ───────────────── SHOPPING BAG DRAWER ───────────────── */}
//       {bagMounted && (
//         <div className="fixed inset-0 z-[110]">
//           {/* Overlay */}
//           <div
//             onClick={() => setIsBagOpen(false)}
//             className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-400
//               ${isBagOpen ? "opacity-100" : "opacity-0"}`}
//           />

//           {/* Drawer */}
//           <aside
//             className={`absolute right-0 top-0 h-full w-full sm:w-[400px] bg-white shadow-2xl
//               flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
//               ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}
//           >
//             {/* Header */}
//             <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
//               <div className="flex items-center gap-2">
//                 <ShoppingBag size={18} className="text-purple-600" />
//                 <h2 className="text-[15px] font-black uppercase tracking-tight">
//                   Your Bag
//                   <span className="ml-2 text-purple-600">({totalItems})</span>
//                 </h2>
//               </div>
//               <button
//                 onClick={() => setIsBagOpen(false)}
//                 aria-label="Close bag"
//                 className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Items */}
//             <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/40">
//               {cart.length > 0 ? (
//                 cart.map((item) => (
//                   <div
//                     key={item.cartId}
//                     className="flex gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
//                   >
//                     {/* Thumbnail */}
//                     <div className="h-24 w-[72px] rounded-xl overflow-hidden bg-gray-100 shrink-0">
//                       <img
//                         src={item.image}
//                         alt={item.name}
//                         className="h-full w-full object-cover"
//                       />
//                     </div>

//                     {/* Info */}
//                     <div className="flex-1 flex flex-col justify-between min-w-0">
//                       <div className="flex items-start justify-between gap-1">
//                         <h4 className="text-[12px] font-bold uppercase leading-snug line-clamp-2">
//                           {item.name}
//                         </h4>
//                         <button
//                           onClick={() => removeFromCart(item.cartId)}
//                           aria-label="Remove item"
//                           className="shrink-0 p-1 text-gray-300 hover:text-red-500 transition-colors rounded"
//                         >
//                           <Trash2 size={14} />
//                         </button>
//                       </div>

//                       <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
//                         Size: {item.selectedSize}
//                         {item.color ? ` · ${item.color}` : ""}
//                       </p>

//                       <div className="flex items-center justify-between mt-2">
//                         {/* Qty stepper */}
//                         <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-7">
//                           <button
//                             onClick={() =>
//                               updateQuantity(item.cartId, Math.max(1, item.quantity - 1))
//                             }
//                             className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
//                           >
//                             <Minus size={11} />
//                           </button>
//                           <span className="w-7 h-7 flex items-center justify-center text-[12px] font-bold border-x border-gray-200">
//                             {item.quantity}
//                           </span>
//                           <button
//                             onClick={() =>
//                               updateQuantity(item.cartId, item.quantity + 1)
//                             }
//                             className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
//                           >
//                             <Plus size={11} />
//                           </button>
//                         </div>

//                         <span className="font-black text-[13px] text-gray-900">
//                           Rs.{(item.price * item.quantity).toLocaleString()}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="h-full flex flex-col items-center justify-center text-center py-20">
//                   <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
//                     <ShoppingBag size={28} className="text-gray-300" />
//                   </div>
//                   <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em]">
//                     Your bag is empty
//                   </p>
//                   <Link
//                     to="/shop"
//                     onClick={() => setIsBagOpen(false)}
//                     className="mt-4 inline-flex items-center gap-1 text-[11px] font-black uppercase text-purple-600 hover:text-purple-700 transition-colors"
//                   >
//                     Start Shopping <ArrowRight size={12} />
//                   </Link>
//                 </div>
//               )}
//             </div>

//             {/* Footer */}
//             {cart.length > 0 && (
//               <div className="p-5 bg-white border-t border-gray-100 shrink-0">
//                 <div className="flex justify-between items-center mb-4">
//                   <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
//                     Subtotal
//                   </span>
//                   <span className="text-[22px] font-black text-gray-900">
//                     Rs.{totalPrice.toLocaleString()}
//                   </span>
//                 </div>

//                 <Link
//                   to="/information"
//                   onClick={() => {
//                     backupCart();
//                     clearCart();
//                     setIsBagOpen(false);
//                   }}
//                   className="block w-full"
//                 >
//                   <button className="w-full py-4 bg-gray-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-purple-600 transition-colors duration-200 active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">
//                     Secure Checkout <ArrowRight size={14} />
//                   </button>
//                 </Link>

//                 <p className="text-center text-[9px] text-gray-400 font-medium uppercase mt-3 tracking-wider">
//                   🚚 Free delivery on orders above Rs. 5,000
//                 </p>
//               </div>
//             )}
//           </aside>
//         </div>
//       )}

//       {/* ───────────────── MOBILE SIDEBAR ───────────────── */}
//       {menuMounted && (
//         <div className="fixed inset-0 z-[120] md:hidden">
//           {/* Overlay */}
//           <div
//             onClick={() => setMenuOpen(false)}
//             className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-400
//               ${menuOpen ? "opacity-100" : "opacity-0"}`}
//           />

//           {/* Sidebar */}
//           <aside
//             className={`absolute left-0 top-0 h-full w-[280px] bg-white shadow-2xl flex flex-col
//               transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
//               ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
//           >
//             {/* Sidebar header */}
//             <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
//               <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-10 w-auto" />
//               <button
//                 onClick={() => setMenuOpen(false)}
//                 aria-label="Close menu"
//                 className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
//               >
//                 <X size={20} />
//               </button>
//             </div>

//             {/* Nav links */}
//             <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
//               {navLinks.map(({ name, path, icon: Icon }, index) => {
//                 const active = location.pathname === path;
//                 return (
//                   <Link
//                     key={path}
//                     to={path}
//                     onClick={() => setMenuOpen(false)}
//                     style={{
//                       transitionDelay: menuOpen ? `${index * 50}ms` : "0ms",
//                     }}
//                     className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300
//                       ${menuOpen ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}
//                       ${
//                         active
//                           ? "bg-purple-50 text-purple-600 shadow-sm"
//                           : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
//                       }`}
//                   >
//                     <span
//                       className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors
//                         ${active ? "bg-purple-100" : "bg-gray-100"}`}
//                     >
//                       <Icon size={16} className={active ? "text-purple-600" : "text-gray-400"} />
//                     </span>
//                     <span className="text-[12px] font-bold uppercase tracking-wider">{name}</span>
//                     {active && (
//                       <span className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-600" />
//                     )}
//                   </Link>
//                 );
//               })}
//             </nav>

//             {/* Bottom account strip */}
//             <div className="p-4 border-t border-gray-100 shrink-0">
//               <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center gap-3 transition-colors active:scale-95">
//                 <div className="h-8 w-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 shadow-sm">
//                   <User size={15} />
//                 </div>
//                 <div className="text-left">
//                   <p className="text-[12px] font-bold text-gray-700 leading-none">Account</p>
//                   <p className="text-[10px] text-gray-400 font-medium mt-0.5">Sign in / Register</p>
//                 </div>
//                 <ArrowRight size={14} className="ml-auto text-gray-300" />
//               </button>
//             </div>
//           </aside>
//         </div>
//       )}
//     </>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingBag,
  Home,
  ShoppingCart,
  Ruler,
  Info,
  Mail,
  User,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { name: "Home", path: "/Home", icon: Home },
  { name: "Shop", path: "/shop", icon: ShoppingCart },
  { name: "Size Guide", path: "/size-guide", icon: Ruler },
  { name: "About", path: "/about", icon: Info },
  { name: "Contact", path: "/contact", icon: Mail },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [bagMounted, setBagMounted] = useState(false);

  const {
    cart,
    isBagOpen,
    setIsBagOpen,
    removeFromCart,
    backupCart,
    clearCart,
    updateQuantity,
  } = useCart();

  const location = useLocation();
  const isDetailinfoPage = location.pathname === "/information";

  // ── Mount/unmount helpers for smooth enter/exit animations ──
  // Mobile menu
  useEffect(() => {
    if (menuOpen) {
      setMenuMounted(true);
    } else {
      const t = setTimeout(() => setMenuMounted(false), 400);
      return () => clearTimeout(t);
    }
  }, [menuOpen]);

  // Shopping bag
  useEffect(() => {
    if (isBagOpen) {
      setBagMounted(true);
    } else {
      const t = setTimeout(() => setBagMounted(false), 400);
      return () => clearTimeout(t);
    }
  }, [isBagOpen]);

  // ── Scroll lock ──
  useEffect(() => {
    document.body.style.overflow = menuOpen || isBagOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, isBagOpen]);

  // ── Close on route change ──
  useEffect(() => {
    setMenuOpen(false);
    setIsBagOpen(false);
  }, [location.pathname]);

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <>
      {/* ───────────────── NAVBAR ───────────────── */}
     <nav className="sticky top-0 z-[100] bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">

          {/* Logo */}
          <Link to="/Home" className="flex items-center transition-transform active:scale-95 shrink-0">
            <img
              src="/teezyclublogo.webp"
              alt="Teezy Club"
              className="h-14 sm:h-16 md:h-20 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          {!isDetailinfoPage && (
            <div className="hidden md:flex items-center gap-8 lg:gap-10">
              {navLinks.map(({ name, path }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`relative text-[11px] lg:text-[12px] font-bold tracking-[0.15em] uppercase transition-colors duration-200
                      ${active ? "text-purple-600" : "text-gray-500 hover:text-gray-900"}`}
                  >
                    {name}
                    {/* Active underline — sits right below text, not floating */}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-purple-600 transition-all duration-300
                        ${active ? "w-full opacity-100" : "w-0 opacity-0"}`}
                    />
                  </Link>
                );
              })}
            </div>
          )}

          {/* Right icons */}
          <div className="flex items-center gap-1 md:gap-3">
            {/* Bag button */}
            <button
              onClick={() => setIsBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-all active:scale-90"
            >
              <ShoppingBag size={22} strokeWidth={2} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-purple-600 text-white text-[9px] h-[18px] min-w-[18px] px-[3px] rounded-full flex items-center justify-center font-black shadow border-2 border-white leading-none">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only, not on info page */}
            {!isDetailinfoPage && (
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all active:scale-90"
              >
                <Menu size={24} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* ───────────────── SHOPPING BAG DRAWER ───────────────── */}
      {bagMounted && (
        <div className="fixed inset-0 z-[110]">
          {/* Overlay */}
          <div
            onClick={() => setIsBagOpen(false)}
            className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-400
              ${isBagOpen ? "opacity-100" : "opacity-0"}`}
          />

          {/* Drawer */}
          <aside
            className={`absolute right-0 top-0 h-full w-full sm:w-[400px] bg-white shadow-2xl
              flex flex-col transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-purple-600" />
                <h2 className="text-[15px] font-black uppercase tracking-tight">
                  Your Bag
                  <span className="ml-2 text-purple-600">({totalItems})</span>
                </h2>
              </div>
              <button
                onClick={() => setIsBagOpen(false)}
                aria-label="Close bag"
                className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/40">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div
                    key={item.cartId}
                    className="flex gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {/* Thumbnail */}
                    <div className="h-24 w-[72px] rounded-xl overflow-hidden bg-gray-100 shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-[12px] font-bold uppercase leading-snug line-clamp-2">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartId)}
                          aria-label="Remove item"
                          className="shrink-0 p-1 text-gray-300 hover:text-red-500 transition-colors rounded"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">
                        Size: {item.selectedSize}
                        {item.color ? ` · ${item.color}` : ""}
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        {/* Qty stepper */}
                        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden h-7">
                          <button
                            onClick={() =>
                              updateQuantity(item.cartId, Math.max(1, item.quantity - 1))
                            }
                            className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-7 h-7 flex items-center justify-center text-[12px] font-bold border-x border-gray-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.cartId, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
                          >
                            <Plus size={11} />
                          </button>
                        </div>

                        <span className="font-black text-[13px] text-gray-900">
                          Rs.{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <ShoppingBag size={28} className="text-gray-300" />
                  </div>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.15em]">
                    Your bag is empty
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setIsBagOpen(false)}
                    className="mt-4 inline-flex items-center gap-1 text-[11px] font-black uppercase text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    Start Shopping <ArrowRight size={12} />
                  </Link>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-gray-100 shrink-0">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Subtotal
                  </span>
                  <span className="text-[22px] font-black text-gray-900">
                    Rs.{totalPrice.toLocaleString()}
                  </span>
                </div>

                <Link
                  to="/information"
                  onClick={() => {
                    backupCart();
                    clearCart();
                    setIsBagOpen(false);
                  }}
                  className="block w-full"
                >
                  <button className="w-full py-4 bg-gray-900 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-purple-600 transition-colors duration-200 active:scale-[0.98] shadow-lg flex items-center justify-center gap-2">
                    Secure Checkout <ArrowRight size={14} />
                  </button>
                </Link>

                <p className="text-center text-[9px] text-gray-400 font-medium uppercase mt-3 tracking-wider">
                  🚚 Free delivery on orders above Rs. 5,000
                </p>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* ───────────────── MOBILE SIDEBAR ───────────────── */}
      {menuMounted && (
        <div className="fixed inset-0 z-[120] md:hidden">
          {/* Overlay */}
          <div
            onClick={() => setMenuOpen(false)}
            className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-400
              ${menuOpen ? "opacity-100" : "opacity-0"}`}
          />

          {/* Sidebar */}
          <aside
            className={`absolute left-0 top-0 h-full w-[280px] bg-white shadow-2xl flex flex-col
              transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
          >
            {/* Sidebar header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
              <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-14 w-auto" />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
              {navLinks.map(({ name, path, icon: Icon }, index) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      transitionDelay: menuOpen ? `${index * 50}ms` : "0ms",
                    }}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300
                      ${menuOpen ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0"}
                      ${
                        active
                          ? "bg-purple-50 text-purple-600 shadow-sm"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                      }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors
                        ${active ? "bg-purple-100" : "bg-gray-100"}`}
                    >
                      <Icon size={16} className={active ? "text-purple-600" : "text-gray-400"} />
                    </span>
                    <span className="text-[12px] font-bold uppercase tracking-wider">{name}</span>
                    {active && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-600" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Bottom account strip */}
            <div className="p-4 border-t border-gray-100 shrink-0">
              <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-xl flex items-center gap-3 transition-colors active:scale-95">
                <div className="h-8 w-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-500 shadow-sm">
                  <User size={15} />
                </div>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-gray-700 leading-none">Account</p>
                  <p className="text-[10px] text-gray-400 font-medium mt-0.5">Sign in / Register</p>
                </div>
                <ArrowRight size={14} className="ml-auto text-gray-300" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}