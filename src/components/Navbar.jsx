
// import { useState, useEffect } from "react";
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
//   Trash2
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
//   const [open, setOpen] = useState(false); // Mobile Menu State
//   const { cart, isBagOpen, setIsBagOpen, removeFromCart, backupCart, restoreCartFromBackup, clearCart } = useCart();
//   const location = useLocation();

//   // Check if current page is Detailinfo
//   const isDetailinfoPage = location.pathname === "/information";

//   // Scroll lock jab koi bhi side panel open ho
//   useEffect(() => {
//     if (open || isBagOpen) {
//       document.body.style.overflow = "hidden";
//     } else {
//       document.body.style.overflow = "auto";
//     }
//   }, [open, isBagOpen]);

//   const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

//   // If user leaves the information page and a backup exists, restore it
//   useEffect(() => {
//     try {
//       const hasBackup = sessionStorage.getItem("teezy_cart_backup");
//       if (location.pathname !== "/information" && hasBackup) {
//         restoreCartFromBackup();
//       }
//     } catch (e) {
//       console.error(e);
//     }
//   }, [location.pathname, restoreCartFromBackup]);

//   return (
//     <>
//       {/* ================= NAVBAR MAIN ================= */}
//       <nav className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-white/10">
//         <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

//           {/* LOGO */}
//           <Link to="/Home" className="flex items-center gap-2">
//             <img
//               src="/teezyclublogo.webp"
//               alt="Teezy Club"
//               className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto object-contain"
//             />
//           </Link>

//           {/* DESKTOP NAV */}
//           {!isDetailinfoPage && (
//             <div className="hidden md:flex items-center gap-10">
//               {navLinks.map(({ name, path }) => {
//                 const active = location.pathname === path;
//                 return (
//                   <Link
//                     key={path}
//                     to={path}
//                     className={`relative text-[11px] font-bold tracking-[0.25em] uppercase transition-colors
//                       ${active ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
//                   >
//                     {name}
//                     {active && (
//                       <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-400 rounded-full" />
//                     )}
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           {/* RIGHT ICONS */}
//           <div className="flex items-center gap-2 md:gap-4">
//             {/* Bag Icon with Badge */}
//             <button
//               onClick={() => setIsBagOpen(true)}
//               className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition"
//             >
//               <ShoppingBag size={22} />
//               {cart.length > 0 && (
//                 <span className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center font-bold animate-bounce">
//                   {cart.length}
//                 </span>
//               )}
//             </button>

//             {/* MOBILE MENU TOGGLE - Hide on Detailinfo page */}
//             {!isDetailinfoPage && (
//               <button
//                 onClick={() => setOpen(true)}
//                 className="md:hidden p-2 rounded-lg bg-white/5 text-blue-400"
//               >
//                 <Menu size={24} />
//               </button>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* ================= SHOPPING BAG MODAL (Right Side) ================= */}
//       {/* ================= SHOPPING BAG MODAL (Right Side) ================= */}
//       <div className={`fixed inset-0 z-[110] transition-all duration-300 ${isBagOpen ? "visible" : "invisible"}`}>
//         <div
//           onClick={() => setIsBagOpen(false)}
//           className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isBagOpen ? "opacity-100" : "opacity-0"}`}
//         />

//         <aside
//           className={`absolute right-0 top-0 h-full w-full max-w-[420px] bg-white shadow-2xl transform transition-transform duration-500 ease-out ${isBagOpen ? "translate-x-0" : "translate-x-full"
//             }`}
//         >
//           <div className="flex flex-col h-full text-black">
//             {/* Header */}
//             <div className="p-5 flex items-center justify-between">
//               <h2 className="text-[24px] font-bold tracking-tight">Your cart</h2>
//               <button onClick={() => setIsBagOpen(false)} className="p-1 hover:scale-110 transition-transform">
//                 <X className="text-black" size={28} strokeWidth={1.5} />
//               </button>
//             </div>

//             <div className="px-5 flex justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 border-b pb-4">
//               <span>Product</span>
//               <span>Total</span>
//             </div>

//             {/* Cart Items List */}
//             <div className="flex-1 overflow-y-auto p-5 space-y-8">
//               {cart.length > 0 ? (
//                 cart.map((item) => (
//                   <div key={item.cartId} className="flex gap-4">
//                     {/* Image Container */}
//                     <div className="h-28 w-24 bg-[#f3f3f3] flex-shrink-0">
//                       <img src={item.image} alt={item.name} className="h-full w-full object-contain p-2" />
//                     </div>

//                     {/* Details Container */}
//                     <div className="flex-1 flex flex-col">
//                       <div className="flex justify-between items-start">
//                         <h4 className="text-[15px] font-bold leading-tight max-w-[180px]">{item.name}</h4>
//                         <span className="text-[13px] font-medium text-gray-600">Rs.{item.price.toLocaleString()}.00</span>
//                       </div>

//                       <div className="mt-1 space-y-0.5">
//                         <p className="text-[13px] font-medium text-gray-600 italic">Rs.{item.price.toLocaleString()}.00</p>
//                         <p className="text-[12px] font-bold text-gray-800 uppercase tracking-wide">Size: {item.selectedSize},</p>
//                         <p className="text-[12px] font-bold text-gray-800 uppercase tracking-wide">Color: {item.color || "Brown"}</p>
//                       </div>

//                       {/* Quantity & Delete Row */}
//                       <div className="flex items-center gap-4 mt-3">
//                         <div className="flex items-center border border-gray-400 h-10 w-32">
//                           <button className="flex-1 h-full flex items-center justify-center text-gray-400 hover:text-black text-xl">—</button>
//                           <span className="flex-1 h-full flex items-center justify-center text-[14px] font-bold border-x border-gray-200">{item.quantity}</span>
//                           <button className="flex-1 h-full flex items-center justify-center text-gray-400 hover:text-black text-xl">+</button>
//                         </div>
//                         <button
//                           onClick={() => removeFromCart(item.cartId)}
//                           className="p-2 hover:text-red-600 text-gray-400 transition-colors"
//                         >
//                           <Trash2 size={18} />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="h-full flex flex-col items-center justify-center py-20">
//                   <ShoppingBag size={40} className="text-gray-200 mb-4" />
//                   <p className="text-gray-400 font-medium">Your cart is empty</p>
//                 </div>
//               )}
//             </div>

//             {/* Cart Footer - Exact Image Style */}
//             {cart.length > 0 && (
//               <div className="p-5 border-t border-gray-100 bg-white space-y-4">
//                 <div className="flex justify-between items-center pt-2 border-t border-gray-200 mt-4">
//                   <span className="text-black font-bold text-[18px]">Estimated total</span>
//                   <span className="text-black font-bold text-[18px]">Rs.{totalPrice.toLocaleString()}.00</span>
//                 </div>

//                 <p className="text-[12px] text-gray-500 leading-snug">
//                   Taxes, Discounts and <span className="underline cursor-pointer">shipping</span> calculated at checkout
//                 </p>

//                 <div className="space-y-3">
//                   <div className="relative">
//                     <select className="w-full bg-white text-gray-700 border border-gray-300 rounded-md p-2.5 text-[14px] appearance-none outline-none">
//                       <option>Select City Name</option>
//                       <option>Karachi</option>
//                       <option>Lahore</option>
//                       <option>Islamabad</option>
//                     </select>
//                     <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
//                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
//                     </div>
//                   </div>

//                   <input
//                     type="tel"
//                     placeholder="03001234567 (Mobile Number)"
//                     className="w-full bg-white text-gray-700 border border-gray-300 rounded-md p-2.5 text-[14px] outline-none"
//                   />
//                 </div>

//                 <div className="flex items-center gap-3 pt-2">
//                   <input type="checkbox" id="terms" className="w-4 h-4 accent-black" />
//                   <label htmlFor="terms" className="text-[12px] text-gray-700 font-medium">
//                     I agree with the terms and conditions.
//                   </label>
//                 </div>

//                 {/* Checkout Button - Link to /information */}
//                 <Link
//                   to="/information"
//                   onClick={() => {
//                     backupCart();
//                     // ensure cart is cleared immediately for UI
//                     clearCart();
//                     // also update localStorage immediately so other sync readers see empty cart
//                     try { localStorage.setItem("teezy_cart", JSON.stringify([])); } catch (e) {}
//                     setIsBagOpen(false);
//                   }}
//                   className="block w-full"
//                 >
//                   <button className="w-full py-4 bg-[#7a7a7a] hover:bg-white hover:text-black text-white font-bold uppercase tracking-[0.2em] text-[13px] transition-all duration-300 rounded-sm shadow-xl">
//                     Check out
//                   </button>
//                 </Link>
//               </div>
//             )}
//           </div>
//         </aside>
//       </div>

//       {/* ================= MOBILE NAV SIDEBAR (Left Side) ================= */}
//       <div className={`fixed inset-0 z-[100] transition ${open ? "visible" : "invisible"}`}>
//         <div
//           onClick={() => setOpen(false)}
//           className={`absolute inset-0 bg-black/80 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
//         />

//         <aside
//           className={`absolute left-0 top-0 h-full w-[80%] max-w-[320px] bg-gray-950 border-r border-white/10 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"
//             }`}
//         >
//           <div className="flex items-center justify-between p-6 border-b border-white/10">
//             <img src="/teezyclublogo.webp" alt="Teezy Club" className="h-14 w-auto object-contain" />
//             <button onClick={() => setOpen(false)}>
//               <X className="text-gray-400 hover:text-white" />
//             </button>
//           </div>

//           <div className="py-6">
//             {navLinks.map(({ name, path, icon: Icon }) => {
//               const active = location.pathname === path;
//               return (
//                 <Link
//                   key={path}
//                   to={path}
//                   onClick={() => setOpen(false)}
//                   className={`flex items-center gap-4 px-6 py-4 text-sm font-bold tracking-widest uppercase transition
//                     ${active ? "text-blue-400 bg-blue-400/10 border-l-4 border-blue-400" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}
//                 >
//                   <Icon size={18} />
//                   {name}
//                 </Link>
//               );
//             })}
//           </div>

//           <div className="absolute bottom-0 w-full p-6 border-t border-white/10 bg-gray-950">
//             <Link
//               to="/"
//               onClick={() => setOpen(false)}
//               className="flex items-center justify-center gap-3 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition"
//             >
//               <User size={18} />
//               logout
//             </Link>
//             <p className="mt-4 text-[10px] text-gray-600 text-center tracking-[0.3em] uppercase">
//               Teezy Club © 2026
//             </p>
//           </div>
//         </aside>
//       </div>
//     </>
//   );
// }

import { useState, useEffect } from "react";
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
  Minus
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
  const [open, setOpen] = useState(false);
  const { cart, isBagOpen, setIsBagOpen, removeFromCart, backupCart, clearCart, updateQuantity } = useCart();
  const location = useLocation();

  const isDetailinfoPage = location.pathname === "/information";

  // Scroll lock
  useEffect(() => {
    document.body.style.overflow = open || isBagOpen ? "hidden" : "auto";
  }, [open, isBagOpen]);

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* ================= NAVBAR MAIN ================= */}
      <nav className="sticky top-0 z-[100] bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[100rem] mx-auto px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">

          {/* LOGO - Responsive Scaling */}
          <Link to="/Home" className="flex items-center transition-transform hover:scale-105">
            <img
              src="/teezyclublogo.webp"
              alt="Teezy Club"
              className="h-12 sm:h-16 md:h-20 xl:h-24 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAV - Enhanced for XL */}
          {!isDetailinfoPage && (
            <div className="hidden md:flex items-center gap-8 lg:gap-12 xl:gap-16">
              {navLinks.map(({ name, path }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`relative text-[11px] xl:text-[13px] font-bold tracking-[0.25em] uppercase transition-all
                      ${active ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
                  >
                    {name}
                    {active && (
                      <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
                    )}
                  </Link>
                );
              })}
            </div>
          )}

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-3 md:gap-6">
            <button
              onClick={() => setIsBagOpen(true)}
              className="relative p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <ShoppingBag size={24} className="xl:w-7 xl:h-7" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] h-5 w-5 rounded-full flex items-center justify-center font-bold animate-pulse shadow-lg">
                  {cart.length}
                </span>
              )}
            </button>

            {!isDetailinfoPage && (
              <button
                onClick={() => setOpen(true)}
                className="md:hidden p-2 rounded-lg bg-white/5 text-blue-400"
              >
                <Menu size={26} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* ================= ENHANCED SHOPPING BAG (Right Side) ================= */}
      <div className={`fixed inset-0 z-[110] transition-all duration-500 ${isBagOpen ? "visible" : "invisible"}`}>
        <div
          onClick={() => setIsBagOpen(false)}
          className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isBagOpen ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          className={`absolute right-0 top-0 h-full w-full sm:w-[450px] xl:w-[500px] bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.2)] transform transition-transform duration-500 ease-in-out ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex flex-col h-full text-black">
            {/* Cart Header */}
            <div className="p-6 flex items-center justify-between border-b border-gray-100">
              <div>
                <h2 className="text-2xl xl:text-3xl font-black tracking-tight uppercase">Your Bag</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{cart.length} Items</p>
              </div>
              <button onClick={() => setIsBagOpen(false)} className="p-2 hover:rotate-90 transition-all duration-300">
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.cartId} className="flex gap-5 group border-b border-gray-50 pb-6">
                    {/* Product Image */}
                    <div className="h-32 w-28 xl:h-40 xl:w-32 bg-[#f9f9f9] rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover mix-blend-multiply transition-transform group-hover:scale-110 duration-500" />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="text-[14px] xl:text-[16px] font-bold leading-tight uppercase tracking-wide">{item.name}</h4>
                          <span className="font-bold text-gray-900">Rs.{item.price.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-4 mt-2">
                          <span className="text-[11px] font-bold bg-gray-100 px-2 py-1 rounded">SIZE: {item.selectedSize}</span>
                          <span className="text-[11px] font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">{item.color || "BROWN"}</span>
                        </div>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-gray-200 rounded-full px-2 py-1 h-9 w-24 xl:w-28">
                          <button className="flex-1 flex justify-center text-gray-400 hover:text-black"><Minus size={14}/></button>
                          <span className="flex-1 text-center text-sm font-bold">{item.quantity}</span>
                          <button className="flex-1 flex justify-center text-gray-400 hover:text-black"><Plus size={14}/></button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.cartId)}
                          className="flex items-center gap-1 text-[11px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-tighter transition-colors"
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center opacity-40">
                  <ShoppingBag size={80} strokeWidth={0.5} />
                  <p className="mt-4 font-bold uppercase tracking-[0.2em] text-sm">Bag is empty</p>
                  <Link to="/shop" onClick={() => setIsBagOpen(false)} className="mt-6 text-blue-600 font-bold border-b-2 border-blue-600">Start Shopping</Link>
                </div>
              )}
            </div>

            {/* Sticky Cart Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm font-medium">Subtotal</span>
                    <span className="font-bold text-gray-900">Rs.{totalPrice.toLocaleString()}.00</span>
                  </div>
                  <div className="flex justify-between items-center text-xl xl:text-2xl pt-2">
                    <span className="font-black uppercase tracking-tighter">Total</span>
                    <span className="font-black text-blue-600">Rs.{totalPrice.toLocaleString()}.00</span>
                  </div>
                </div>

                <div className="space-y-3">
                   <Link
                    to="/information"
                    onClick={() => {
                      backupCart();
                      clearCart();
                      setIsBagOpen(false);
                    }}
                    className="block"
                  >
                    <button className="w-full py-5 bg-black hover:bg-gray-800 text-white font-black uppercase tracking-[0.2em] text-[13px] xl:text-[15px] transition-all duration-300 rounded-xl shadow-2xl active:scale-95">
                      Proceed to Checkout
                    </button>
                  </Link>
                  <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                    Free shipping on orders above Rs. 5000
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ================= MOBILE NAV SIDEBAR (Left Side) ================= */}
      <div className={`fixed inset-0 z-[120] transition ${open ? "visible" : "invisible"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/90 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute left-0 top-0 h-full w-[85%] max-w-[350px] bg-black border-r border-white/10 transform transition-transform duration-500 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="p-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-12">
               <img src="/teezyclublogo.webp" alt="Logo" className="h-16 w-auto" />
               <button onClick={() => setOpen(false)} className="text-white"><X size={30}/></button>
            </div>
            <div className="space-y-6">
              {navLinks.map(({ name, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-6 text-lg font-black uppercase tracking-[0.2em] ${location.pathname === path ? "text-blue-400" : "text-gray-500"}`}
                >
                  <Icon size={20} />
                  {name}
                </Link>
              ))}
            </div>
            <div className="mt-auto pb-6">
              <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-white font-bold uppercase tracking-widest flex items-center justify-center gap-3">
                <User size={18} /> Logout
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}