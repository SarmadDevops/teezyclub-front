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
//   Trash2,
//   Plus,
//   Minus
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
//   const [open, setOpen] = useState(false);
//   const { cart, isBagOpen, setIsBagOpen, removeFromCart, backupCart, clearCart, updateQuantity } = useCart();
//   const location = useLocation();

//   const isDetailinfoPage = location.pathname === "/information";

//   // Scroll lock
//   useEffect(() => {
//     document.body.style.overflow = open || isBagOpen ? "hidden" : "auto";
//   }, [open, isBagOpen]);

//   const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

//   return (
//     <>
//       {/* ================= NAVBAR MAIN ================= */}
//       <nav className="sticky top-0 z-[100] bg-black/90 backdrop-blur-md border-b border-white/10">
//         <div className="max-w-[100rem] mx-auto px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">

//           {/* LOGO - Responsive Scaling */}
//           <Link to="/Home" className="flex items-center transition-transform hover:scale-105">
//             <img
//               src="/teezyclublogo.webp"
//               alt="Teezy Club"
//               className="h-12 sm:h-16 md:h-20 xl:h-24 w-auto object-contain"
//             />
//           </Link>

//           {/* DESKTOP NAV - Enhanced for XL */}
//           {!isDetailinfoPage && (
//             <div className="hidden md:flex items-center gap-8 lg:gap-12 xl:gap-16">
//               {navLinks.map(({ name, path }) => {
//                 const active = location.pathname === path;
//                 return (
//                   <Link
//                     key={path}
//                     to={path}
//                     className={`relative text-[11px] xl:text-[13px] font-bold tracking-[0.25em] uppercase transition-all
//                       ${active ? "text-blue-400" : "text-gray-400 hover:text-white"}`}
//                   >
//                     {name}
//                     {active && (
//                       <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.8)]" />
//                     )}
//                   </Link>
//                 );
//               })}
//             </div>
//           )}

//           {/* RIGHT ICONS */}
//           <div className="flex items-center gap-3 md:gap-6">
//             <button
//               onClick={() => setIsBagOpen(true)}
//               className="relative p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"
//             >
//               <ShoppingBag size={24} className="xl:w-7 xl:h-7" />
//               {cart.length > 0 && (
//                 <span className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] h-5 w-5 rounded-full flex items-center justify-center font-bold animate-pulse shadow-lg">
//                   {cart.length}
//                 </span>
//               )}
//             </button>

//             {!isDetailinfoPage && (
//               <button
//                 onClick={() => setOpen(true)}
//                 className="md:hidden p-2 rounded-lg bg-white/5 text-blue-400"
//               >
//                 <Menu size={26} />
//               </button>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* ================= ENHANCED SHOPPING BAG (Right Side) ================= */}
//       <div className={`fixed inset-0 z-[110] transition-all duration-500 ${isBagOpen ? "visible" : "invisible"}`}>
//         <div
//           onClick={() => setIsBagOpen(false)}
//           className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isBagOpen ? "opacity-100" : "opacity-0"}`}
//         />

//         <aside
//           className={`absolute right-0 top-0 h-full w-full sm:w-[450px] xl:w-[500px] bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.2)] transform transition-transform duration-500 ease-in-out ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}
//         >
//           <div className="flex flex-col h-full text-black">
//             {/* Cart Header */}
//             <div className="p-6 flex items-center justify-between border-b border-gray-100">
//               <div>
//                 <h2 className="text-2xl xl:text-3xl font-black tracking-tight uppercase">Your Bag</h2>
//                 <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{cart.length} Items</p>
//               </div>
//               <button onClick={() => setIsBagOpen(false)} className="p-2 hover:rotate-90 transition-all duration-300">
//                 <X size={32} strokeWidth={1.5} />
//               </button>
//             </div>

//             {/* Cart Items List */}
//             <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
//               {cart.length > 0 ? (
//                 cart.map((item) => (
//                   <div key={item.cartId} className="flex gap-5 group border-b border-gray-50 pb-6">
//                     {/* Product Image */}
//                     <div className="h-32 w-28 xl:h-40 xl:w-32 bg-[#f9f9f9] rounded-lg overflow-hidden flex-shrink-0">
//                       <img src={item.image} alt={item.name} className="h-full w-full object-cover mix-blend-multiply transition-transform group-hover:scale-110 duration-500" />
//                     </div>

//                     {/* Product Details */}
//                     <div className="flex-1 flex flex-col justify-between py-1">
//                       <div>
//                         <div className="flex justify-between items-start">
//                           <h4 className="text-[14px] xl:text-[16px] font-bold leading-tight uppercase tracking-wide">{item.name}</h4>
//                           <span className="font-bold text-gray-900">Rs.{item.price.toLocaleString()}</span>
//                         </div>
//                         <div className="flex gap-4 mt-2">
//                           <span className="text-[11px] font-bold bg-gray-100 px-2 py-1 rounded">SIZE: {item.selectedSize}</span>
//                           <span className="text-[11px] font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">{item.color || "BROWN"}</span>
//                         </div>
//                       </div>

//                       {/* Quantity & Actions */}
//                       <div className="flex items-center justify-between mt-4">
//                         <div className="flex items-center border border-gray-200 rounded-full px-2 py-1 h-9 w-24 xl:w-28">
//                           <button className="flex-1 flex justify-center text-gray-400 hover:text-black"><Minus size={14}/></button>
//                           <span className="flex-1 text-center text-sm font-bold">{item.quantity}</span>
//                           <button className="flex-1 flex justify-center text-gray-400 hover:text-black"><Plus size={14}/></button>
//                         </div>
//                         <button 
//                           onClick={() => removeFromCart(item.cartId)}
//                           className="flex items-center gap-1 text-[11px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-tighter transition-colors"
//                         >
//                           <Trash2 size={14} /> Remove
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="h-full flex flex-col items-center justify-center opacity-40">
//                   <ShoppingBag size={80} strokeWidth={0.5} />
//                   <p className="mt-4 font-bold uppercase tracking-[0.2em] text-sm">Bag is empty</p>
//                   <Link to="/shop" onClick={() => setIsBagOpen(false)} className="mt-6 text-blue-600 font-bold border-b-2 border-blue-600">Start Shopping</Link>
//                 </div>
//               )}
//             </div>

//             {/* Sticky Cart Footer */}
//             {cart.length > 0 && (
//               <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-5">
//                 <div className="space-y-2">
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-500 text-sm font-medium">Subtotal</span>
//                     <span className="font-bold text-gray-900">Rs.{totalPrice.toLocaleString()}.00</span>
//                   </div>
//                   <div className="flex justify-between items-center text-xl xl:text-2xl pt-2">
//                     <span className="font-black uppercase tracking-tighter">Total</span>
//                     <span className="font-black text-blue-600">Rs.{totalPrice.toLocaleString()}.00</span>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                    <Link
//                     to="/information"
//                     onClick={() => {
//                       backupCart();
//                       clearCart();
//                       setIsBagOpen(false);
//                     }}
//                     className="block"
//                   >
//                     <button className="w-full py-5 bg-black hover:bg-gray-800 text-white font-black uppercase tracking-[0.2em] text-[13px] xl:text-[15px] transition-all duration-300 rounded-xl shadow-2xl active:scale-95">
//                       Proceed to Checkout
//                     </button>
//                   </Link>
//                   <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
//                     Free shipping on orders above Rs. 5000
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </aside>
//       </div>

//       {/* ================= MOBILE NAV SIDEBAR (Left Side) ================= */}
//       <div className={`fixed inset-0 z-[120] transition ${open ? "visible" : "invisible"}`}>
//         <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/90 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
//         <aside className={`absolute left-0 top-0 h-full w-[85%] max-w-[350px] bg-black border-r border-white/10 transform transition-transform duration-500 ${open ? "translate-x-0" : "-translate-x-full"}`}>
//           <div className="p-8 flex flex-col h-full">
//             <div className="flex items-center justify-between mb-12">
//                <img src="/teezyclublogo.webp" alt="Logo" className="h-16 w-auto" />
//                <button onClick={() => setOpen(false)} className="text-white"><X size={30}/></button>
//             </div>
//             <div className="space-y-6">
//               {navLinks.map(({ name, path, icon: Icon }) => (
//                 <Link
//                   key={path}
//                   to={path}
//                   onClick={() => setOpen(false)}
//                   className={`flex items-center gap-6 text-lg font-black uppercase tracking-[0.2em] ${location.pathname === path ? "text-blue-400" : "text-gray-500"}`}
//                 >
//                   <Icon size={20} />
//                   {name}
//                 </Link>
//               ))}
//             </div>
//             <div className="mt-auto pb-6">
//               <button className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-white font-bold uppercase tracking-widest flex items-center justify-center gap-3">
//                 <User size={18} /> Logout
//               </button>
//             </div>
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

  // Scroll lock when sidebar or bag is open
  useEffect(() => {
    document.body.style.overflow = open || isBagOpen ? "hidden" : "auto";
  }, [open, isBagOpen]);

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <>
      {/* ================= NAVBAR MAIN ================= */}
      <nav className="sticky top-0 z-[100] bg-black/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[100rem] mx-auto px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/Home" className="flex items-center transition-transform hover:scale-105 active:scale-95">
            <img
              src="/teezyclublogo.webp"
              alt="Teezy Club"
              className="h-12 sm:h-16 md:h-20 xl:h-24 w-auto object-contain"
            />
          </Link>

          {/* DESKTOP NAV - Updated to Purple-500 */}
          {!isDetailinfoPage && (
            <div className="hidden md:flex items-center gap-8 lg:gap-12 xl:gap-16">
              {navLinks.map(({ name, path }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`relative text-[11px] xl:text-[13px] font-bold tracking-[0.3em] uppercase transition-all duration-300
                      ${active ? "text-purple-500" : "text-gray-400 hover:text-white"}`}
                  >
                    {name}
                    {active && (
                      <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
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
              className="relative p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all active:scale-90"
            >
              <ShoppingBag size={24} className="xl:w-7 xl:h-7" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-purple-500 text-white text-[10px] h-5 w-5 rounded-full flex items-center justify-center font-black animate-pulse shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                  {cart.length}
                </span>
              )}
            </button>

            {!isDetailinfoPage && (
              <button
                onClick={() => setOpen(true)}
                className="md:hidden p-2 rounded-lg bg-white/5 text-purple-500 active:scale-90"
              >
                <Menu size={26} />
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* ================= SHOPPING BAG (Right Side) ================= */}
      <div className={`fixed inset-0 z-[110] transition-all duration-500 ${isBagOpen ? "visible" : "invisible"}`}>
        <div
          onClick={() => setIsBagOpen(false)}
          className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-500 ${isBagOpen ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          className={`absolute right-0 top-0 h-full w-full sm:w-[450px] xl:w-[500px] bg-white shadow-[-10px_0_40px_rgba(0,0,0,0.4)] transform transition-transform duration-500 ease-in-out ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex flex-col h-full text-black">
            {/* Cart Header */}
            <div className="p-6 flex items-center justify-between border-b border-gray-100">
              <div>
                <h2 className="text-2xl xl:text-3xl font-black tracking-tighter uppercase">Your Bag</h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-1">{cart.length} Items Selected</p>
              </div>
              <button onClick={() => setIsBagOpen(false)} className="p-2 hover:rotate-90 transition-all duration-300 text-gray-400 hover:text-black">
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-[#fcfcfc]">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.cartId} className="flex gap-5 group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm transition-hover hover:shadow-md">
                    {/* Product Image */}
                    <div className="h-32 w-28 xl:h-40 xl:w-32 bg-[#f3f3f3] rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover mix-blend-multiply transition-transform group-hover:scale-110 duration-700" />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-[13px] xl:text-[15px] font-black leading-tight uppercase tracking-tight">{item.name}</h4>
                          <span className="font-bold text-purple-600 text-sm whitespace-nowrap">Rs.{item.price.toLocaleString()}</span>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <span className="text-[9px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-md uppercase">Size: {item.selectedSize}</span>
                          <span className="text-[9px] font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-md uppercase">{item.color || "Default"}</span>
                        </div>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 p-1 h-9 w-24 xl:w-28">
                          <button 
                            onClick={() => updateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                            className="flex-1 flex justify-center text-gray-400 hover:text-purple-600 transition-colors"
                          >
                            <Minus size={14}/>
                          </button>
                          <span className="flex-1 text-center text-sm font-black">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                            className="flex-1 flex justify-center text-gray-400 hover:text-purple-600 transition-colors"
                          >
                            <Plus size={14}/>
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.cartId)}
                          className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                          title="Remove Item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center opacity-30">
                  <ShoppingBag size={80} strokeWidth={0.5} />
                  <p className="mt-4 font-black uppercase tracking-[0.3em] text-xs">Bag is empty</p>
                  <Link to="/shop" onClick={() => setIsBagOpen(false)} className="mt-6 px-6 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-full">Explore Shop</Link>
                </div>
              )}
            </div>

            {/* Sticky Cart Footer */}
            {cart.length > 0 && (
              <div className="p-8 bg-white border-t border-gray-100 space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-gray-500 text-xs font-bold uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-black">Rs.{totalPrice.toLocaleString()}.00</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                    <span className="font-black uppercase tracking-tighter text-2xl">Total</span>
                    <span className="font-black text-purple-600 text-2xl">Rs.{totalPrice.toLocaleString()}.00</span>
                  </div>
                </div>

                <div className="space-y-4">
                   <Link
                    to="/information"
                    onClick={() => {
                      backupCart();
                      clearCart();
                      setIsBagOpen(false);
                    }}
                    className="block"
                  >
                    <button className="w-full py-5 bg-black hover:bg-purple-600 text-white font-black uppercase tracking-[0.25em] text-[13px] xl:text-[15px] transition-all duration-500 rounded-2xl shadow-xl shadow-purple-500/10 active:scale-95">
                      Check Out Now
                    </button>
                  </Link>
                  <p className="text-center text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">
                    Complimentary Shipping on all orders above Rs. 5000
                  </p>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ================= MOBILE NAV SIDEBAR (Left Side) ================= */}
      <div className={`fixed inset-0 z-[120] transition ${open ? "visible" : "invisible"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/95 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside className={`absolute left-0 top-0 h-full w-[85%] max-w-[350px] bg-black border-r border-white/5 transform transition-transform duration-500 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="p-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-16">
               <img src="/teezyclublogo.webp" alt="Logo" className="h-16 w-auto" />
               <button onClick={() => setOpen(false)} className="text-white p-2 bg-white/5 rounded-full"><X size={24}/></button>
            </div>
            
            <div className="space-y-8">
              {navLinks.map(({ name, path, icon: Icon }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-6 text-xl font-black uppercase tracking-[0.2em] transition-all
                      ${active ? "text-purple-500 translate-x-2" : "text-gray-500 hover:text-white"}`}
                  >
                    <Icon size={22} className={active ? "text-purple-500" : "text-gray-600"} />
                    {name}
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto pb-6">
              <button className="w-full py-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-400 font-black uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-transform">
                <User size={18} /> User Account
              </button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}