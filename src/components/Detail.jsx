// import React, { useState, useEffect } from 'react';
// import { useCart } from "../context/CartContext";
// import { useNavigate, Link } from "react-router-dom";
// import axios from "axios";
// import { 
//   ChevronDown, 
//   ChevronUp, 
//   ShoppingCart, 
//   Lock,
// } from 'lucide-react';

// export default function Information() {
//   const { cart, clearCart, clearCartBackup, restoreCartFromBackup } = useCart();
//   const navigate = useNavigate();
  
//   const [isOrderSummaryOpen, setIsOrderSummaryOpen] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState("");

//   // ✅ Form state
//   const [formData, setFormData] = useState({
//     email: "",
//     firstName: "",
//     lastName: "",
//     address: "",
//     apartment: "",
//     city: "",
//     postalCode: "",
//     phone: "",
//   });

//   const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
//   const shipping = 149;
//   const total = subtotal + shipping;

//   const handleChange = (e) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleCompleteOrder = async (e) => {
//     e.preventDefault();
//     setIsProcessing(true);
//     setError("");

//     // ✅ Build order payload for backend
//     const orderPayload = {
//       customerName: `${formData.firstName} ${formData.lastName}`,
//       customerEmail: formData.email,
//       phone: formData.phone,
//       address: `${formData.address}${formData.apartment ? ", " + formData.apartment : ""}, ${formData.city}${formData.postalCode ? " " + formData.postalCode : ""}, Pakistan`,
//       total: total,
//       cart: cart.map((item) => ({
//         productId: item._id || item.id?.toString(),
//         name: item.name,
//         price: item.price,
//         quantity: item.quantity,
//         selectedSize: item.selectedSize || "",
//         color: item.color || "",
//       })),
//     };

//     try {
//       // ✅ Send order to backend
//       const { data } = await axios.post("http://localhost:5000/api/orders", orderPayload);

//       // ✅ Clear cart after successful order
//       sessionStorage.removeItem("teezy_cart_backup");
//       clearCartBackup();
//       clearCart();

//       // ✅ Navigate to order slip with real order data
//       navigate("/order-slip", {
//         state: {
//           orderData: {
//             total: `Rs ${total.toLocaleString()}.00`,
//             id: data.order._id,
//             items: cart,
//             customerName: orderPayload.customerName,
//             customerEmail: formData.email,
//             address: orderPayload.address,
//           },
//         },
//       });
//     } catch (err) {
//       console.error("Order failed:", err);
//       setError("Order place karne mein masla hua. Dobara try karein.");
//       setIsProcessing(false);
//     }
//   };

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     return () => {
//       try {
//         const hasBackup = sessionStorage.getItem("teezy_cart_backup");
//         if (hasBackup) restoreCartFromBackup();
//       } catch (err) {
//         console.error("Restoration error:", err);
//       }
//     };
//   }, [restoreCartFromBackup]);

//   return (
//     <div className="min-h-screen bg-white flex flex-col font-sans text-[#333] antialiased">
      
//       {/* --- MOBILE SUMMARY HEADER --- */}
//       <div className="lg:hidden bg-[#fafafa] border-b border-gray-200 p-4 flex justify-between items-center sticky top-0 z-50">
//         <button 
//           onClick={() => setIsOrderSummaryOpen(!isOrderSummaryOpen)}
//           className="flex items-center gap-2 text-[#005bd3] text-sm font-medium"
//         >
//           <ShoppingCart className="w-5 h-5 text-[#333]" />
//           <span>{isOrderSummaryOpen ? 'Hide order summary' : 'Show order summary'}</span>
//           {isOrderSummaryOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
//         </button>
//         <span className="font-bold">Rs {total.toLocaleString()}.00</span>
//       </div>
      
//       {/* Mobile Summary Dropdown */}
//       {isOrderSummaryOpen && (
//         <div className="lg:hidden bg-[#fafafa] px-6 py-6 border-b border-gray-200">
//           <SummaryContent cart={cart} subtotal={subtotal} shipping={shipping} total={total} />
//         </div>
//       )}

//       <div className="flex flex-col lg:flex-row flex-1">
        
//         {/* --- LEFT SIDE: FORM --- */}
//         <div className="w-full lg:w-[58%] px-6 py-8 lg:px-20 lg:py-12 border-r border-gray-200">
//           <div className="max-w-[580px] ml-auto">
            
//             {/* Logo */}
//             <h1 className="hidden lg:block text-2xl font-black mb-8 tracking-tighter uppercase">TEEZY.</h1>

//             {/* ✅ Error message */}
//             {error && (
//               <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md text-red-600 text-[13px]">
//                 {error}
//               </div>
//             )}

//             <form onSubmit={handleCompleteOrder} className="space-y-8">

//               {/* Contact Section */}
//               <section>
//                 <div className="flex justify-between items-center mb-2">
//                   <h2 className="text-[17px] font-semibold">Contact</h2>
//                   <button type="button" onClick={() => navigate("/login")} className="text-[12px] text-[#005bd3] underline">
//                     Log in
//                   </button>
//                 </div>
//                 <input 
//                   required
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Email" 
//                   className="w-full p-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#005bd3] focus:border-[#005bd3] outline-none text-[14px] transition-all" 
//                 />
//               </section>

//               {/* Delivery Section */}
//               <section>
//                 <h2 className="text-[17px] font-semibold mb-3">Delivery</h2>
//                 <div className="space-y-3">
//                   <select className="w-full p-3 border border-gray-300 rounded-md text-[14px] bg-white">
//                     <option>Pakistan</option>
//                   </select>
                  
//                   <div className="grid grid-cols-2 gap-3">
//                     <input
//                       required type="text" name="firstName" value={formData.firstName}
//                       onChange={handleChange} placeholder="First name"
//                       className="p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                     />
//                     <input
//                       required type="text" name="lastName" value={formData.lastName}
//                       onChange={handleChange} placeholder="Last name"
//                       className="p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                     />
//                   </div>

//                   <input
//                     required type="text" name="address" value={formData.address}
//                     onChange={handleChange} placeholder="Address"
//                     className="w-full p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                   />
//                   <input
//                     type="text" name="apartment" value={formData.apartment}
//                     onChange={handleChange} placeholder="Apartment, suite, etc. (optional)"
//                     className="w-full p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                   />
                  
//                   <div className="grid grid-cols-2 gap-3">
//                     <input
//                       required type="text" name="city" value={formData.city}
//                       onChange={handleChange} placeholder="City"
//                       className="p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                     />
//                     <input
//                       type="text" name="postalCode" value={formData.postalCode}
//                       onChange={handleChange} placeholder="Postal code (optional)"
//                       className="p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                     />
//                   </div>
                  
//                   <input
//                     required type="tel" name="phone" value={formData.phone}
//                     onChange={handleChange} placeholder="Phone"
//                     className="w-full p-3 border border-gray-300 rounded-md text-[14px] focus:ring-1 focus:ring-[#005bd3] outline-none"
//                   />
//                 </div>
//               </section>

//               {/* Payment Section */}
//               <section>
//                 <h2 className="text-[17px] font-semibold">Payment</h2>
//                 <p className="text-[12px] text-gray-500 mb-3">All transactions are secure and encrypted.</p>
//                 <div className="border border-[#005bd3] rounded-md overflow-hidden shadow-sm">
//                   <div className="p-4 bg-[#f0f5ff] flex justify-between items-center">
//                     <span className="font-semibold text-[13px]">Cash on Delivery (COD)</span>
//                   </div>
//                   <div className="p-6 bg-[#f9f9f9] text-center border-t border-[#d9e5ff]">
//                     <p className="text-[12px] text-gray-600">📦 Cash on Delivery — You will receive an SMS or a call to confirm your order.</p>
//                   </div>
//                 </div>
//               </section>

//               {/* Submit Button */}
//               <div className="flex flex-col gap-4">
//                 <button 
//                   type="submit" 
//                   disabled={isProcessing}
//                   className={`w-full py-5 bg-[#005bd3] hover:bg-[#004bb5] text-white font-bold rounded-md text-[15px] transition-all active:scale-[0.98] shadow-md
//                     ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
//                 >
//                   {isProcessing ? (
//                     <span className="flex items-center justify-center gap-2">
//                       <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
//                       </svg>
//                       Processing...
//                     </span>
//                   ) : 'Complete order'}
//                 </button>
//                 <Link to="/cart" className="text-center text-[13px] text-[#005bd3] hover:underline">
//                   Return to cart
//                 </Link>
//               </div>

//             </form>
//           </div>
//         </div>

//         {/* --- RIGHT SIDE: SUMMARY --- */}
//         <div className="hidden lg:block w-full lg:w-[42%] bg-[#fafafa] px-6 py-8 lg:px-12 lg:py-12 border-l border-gray-200">
//           <div className="max-w-[420px]">
//             <SummaryContent cart={cart} subtotal={subtotal} shipping={shipping} total={total} />
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// // ✅ Summary Content reusable component
// function SummaryContent({ cart, subtotal, shipping, total }) {
//   return (
//     <>
//       <div className="space-y-4 mb-6">
//         {cart.map((item) => (
//           <div key={item.cartId} className="flex items-center gap-4">
//             <div className="relative w-16 h-16 bg-white border border-gray-200 rounded-md shrink-0">
//               <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
//               <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shadow-sm">
//                 {item.quantity}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <h3 className="text-[13px] font-semibold truncate">{item.name}</h3>
//               <p className="text-[11px] text-gray-500 uppercase tracking-tight">{item.selectedSize} / {item.color || 'DEFAULT'}</p>
//             </div>
//             <span className="text-[13px] font-medium whitespace-nowrap">Rs {item.price.toLocaleString()}.00</span>
//           </div>
//         ))}
//       </div>

//       <div className="border-t border-gray-200 py-4 space-y-2">
//         <div className="flex justify-between text-[13px]">
//           <span className="text-gray-600">Subtotal</span>
//           <span className="font-semibold text-gray-900">Rs {subtotal.toLocaleString()}.00</span>
//         </div>
//         <div className="flex justify-between text-[13px]">
//           <span className="text-gray-600">Shipping</span>
//           <span className="font-semibold text-gray-900">Rs {shipping}.00</span>
//         </div>
//       </div>

//       <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
//         <span className="text-[17px] font-bold text-gray-900">Total</span>
//         <div className="flex items-baseline gap-2">
//           <span className="text-[11px] text-gray-500 font-bold">PKR</span>
//           <span className="text-[22px] font-bold text-gray-900 tracking-tight">Rs {total.toLocaleString()}.00</span>
//         </div>
//       </div>
      
//       <div className="mt-8 flex items-center gap-2 text-[11px] text-gray-400">
//         <Lock className="w-3 h-3" />
//         <span>Secure checkout SSL encrypted</span>
//       </div>
//     </>
//   );
// }


import React, { useState, useEffect } from 'react';
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { 
  ChevronDown, 
  ChevronUp, 
  ShoppingCart, 
  Lock,
  ChevronRight,
  Truck,
  ShieldCheck
} from 'lucide-react';

export default function Information() {
  const { cart, clearCart, clearCartBackup, restoreCartFromBackup } = useCart();
  const navigate = useNavigate();
  
  const [isOrderSummaryOpen, setIsOrderSummaryOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    phone: "",
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 149;
  const total = subtotal + shipping;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCompleteOrder = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setError("");

    const orderPayload = {
      customerName: `${formData.firstName} ${formData.lastName}`,
      customerEmail: formData.email,
      phone: formData.phone,
      address: `${formData.address}${formData.apartment ? ", " + formData.apartment : ""}, ${formData.city}${formData.postalCode ? " " + formData.postalCode : ""}, Pakistan`,
      total: total,
      cart: cart.map((item) => ({
        productId: item._id || item.id?.toString(),
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        selectedSize: item.selectedSize || "",
        color: item.color || "",
      })),
    };

    try {
      const { data } = await axios.post("http://localhost:5000/api/orders", orderPayload);
      sessionStorage.removeItem("teezy_cart_backup");
      clearCartBackup();
      clearCart();

      navigate("/order-slip", {
        state: {
          orderData: {
            total: `Rs ${total.toLocaleString()}.00`,
            id: data.order._id,
            items: cart,
            customerName: orderPayload.customerName,
            customerEmail: formData.email,
            address: orderPayload.address,
          },
        },
      });
    } catch (err) {
      setError("Order place karne mein masla hua. Dobara try karein.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#2c2c2c] antialiased">
      
      {/* --- MOBILE STICKY HEADER --- */}
      <div className="lg:hidden bg-white border-b border-gray-100 p-4 sticky top-0 z-50 shadow-sm">
        <div className="flex justify-between items-center max-w-xl mx-auto">
            <button 
              onClick={() => setIsOrderSummaryOpen(!isOrderSummaryOpen)}
              className="flex items-center gap-2 text-[#2563eb] font-medium text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{isOrderSummaryOpen ? 'Hide Summary' : 'Show Summary'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${isOrderSummaryOpen ? 'rotate-180' : ''}`} />
            </button>
            <span className="font-bold text-lg text-gray-900">Rs {total.toLocaleString()}</span>
        </div>
      </div>
      
      {/* Mobile Dropdown Summary */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-[#f9fafb] ${isOrderSummaryOpen ? 'max-h-[1000px] border-b' : 'max-h-0'}`}>
        <div className="p-6">
          <SummaryContent cart={cart} subtotal={subtotal} shipping={shipping} total={total} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row flex-1 max-w-[1400px] mx-auto w-full">
        
        {/* --- LEFT SIDE: FORM --- */}
        <div className="w-full lg:w-[60%] px-6 py-10 lg:px-16 lg:py-16">
          <div className="max-w-[600px] ml-auto">
            

            <h1 className="text-3xl font-black mb-10 tracking-tighter">TEEZY<span className="text-blue-600">.</span></h1>

            {error && (
              <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-md text-red-700 text-sm animate-pulse">
                {error}
              </div>
            )}

            <form onSubmit={handleCompleteOrder} className="space-y-10">

              {/* Contact Section */}
              <section>
                <div className="flex justify-between items-end mb-4">
                  <h2 className="text-lg font-bold tracking-tight">Contact Information</h2>
                  <p className="text-xs text-gray-500">Already have an account? <button type="button" onClick={() => navigate("/login")} className="text-blue-600 font-medium hover:underline">Log in</button></p>
                </div>
                <div className="relative group">
                    <input 
                    required type="email" name="email" value={formData.email} onChange={handleChange}
                    placeholder="Email address" 
                    className="w-full p-4 pt-5 pb-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none transition-all peer" 
                    />
                    <label className="absolute left-4 top-1 text-[10px] uppercase font-bold text-gray-400 opacity-0 peer-placeholder-shown:opacity-0 peer-focus:opacity-100 transition-opacity">Email address</label>
                </div>
              </section>

              {/* Delivery Section */}
              <section>
                <h2 className="text-lg font-bold tracking-tight mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <select className="w-full p-4 border border-gray-200 rounded-lg bg-gray-50 text-sm font-medium">
                        <option>Pakistan</option>
                    </select>
                  </div>
                  
                  <input
                    required type="text" name="firstName" value={formData.firstName} onChange={handleChange}
                    placeholder="First name" className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                  />
                  <input
                    required type="text" name="lastName" value={formData.lastName} onChange={handleChange}
                    placeholder="Last name" className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                  />

                  <div className="md:col-span-2">
                    <input
                        required type="text" name="address" value={formData.address} onChange={handleChange}
                        placeholder="Address (House #, Street, Area)" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <input
                        type="text" name="apartment" value={formData.apartment} onChange={handleChange}
                        placeholder="Apartment, suite, etc. (optional)" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                    />
                  </div>
                  
                  <input
                    required type="text" name="city" value={formData.city} onChange={handleChange}
                    placeholder="City" className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                  />
                  <input
                    type="text" name="postalCode" value={formData.postalCode} onChange={handleChange}
                    placeholder="Postal code (optional)" className="p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                  />
                  
                  <div className="md:col-span-2">
                    <input
                        required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        placeholder="Phone (e.g. 0300 1234567)" className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 outline-none text-sm transition-all"
                    />
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section>
                <h2 className="text-lg font-bold tracking-tight mb-4">Payment Method</h2>
                <div className="border-2 border-blue-600 rounded-xl overflow-hidden bg-blue-50/30">
                  <div className="p-4 flex justify-between items-center border-b border-blue-100">
                    <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full border-4 border-blue-600 bg-white"></div>
                        <span className="font-bold text-sm">Cash on Delivery (COD)</span>
                    </div>
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Pay with cash upon delivery. Our courier will contact you before arriving at your doorstep.
                    </p>
                  </div>
                </div>
              </section>

              {/* Submit Button */}
           {/* Submit Button */}
<div className="pt-4 space-y-4">
  <button 
    type="submit" 
    disabled={isProcessing}
    className={`w-full py-5 bg-[#005bd3] hover:bg-[#004bb5] text-white font-bold rounded-xl text-base transition-all active:scale-[0.99] shadow-lg shadow-blue-500/20 flex items-center justify-center gap-3
      ${isProcessing ? 'opacity-80 cursor-not-allowed' : ''}`}
  >
    {isProcessing ? (
      <>
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        Processing Order...
      </>
    ) : (
      <>
        <span>Place Order Now</span>
        <ChevronRight className="w-5 h-5" />
      </>
    )}
  </button>
  
  <Link to="/cart" className="block text-center text-sm font-medium text-gray-500 hover:text-black transition-colors">
    ← Back to shopping bag
  </Link>
</div>
            </form>
          </div>
        </div>

        {/* --- RIGHT SIDE: SUMMARY --- */}
        <div className="hidden lg:block w-full lg:w-[40%] bg-[#f8f9fa] px-12 py-16 sticky top-0 h-screen overflow-y-auto">
          <div className="max-w-[420px]">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
                Order Summary
                <span className="bg-blue-600 text-white text-[10px] py-1 px-2 rounded-full uppercase tracking-widest">{cart.length} items</span>
            </h2>
            <SummaryContent cart={cart} subtotal={subtotal} shipping={shipping} total={total} />
            
            <div className="mt-12 p-4 bg-white rounded-xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-xs text-gray-600">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span>Secure SSL encryption for your safety</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                    <Truck className="w-4 h-4 text-blue-500" />
                    <span>Estimated delivery: 3-5 business days</span>
                </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function SummaryContent({ cart, subtotal, shipping, total }) {
  return (
    <div className="space-y-6">
      <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
        {cart.map((item) => (
          <div key={item.cartId} className="flex items-center gap-4 group">
            <div className="relative w-20 h-20 bg-white border border-gray-100 rounded-xl shrink-0 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <span className="absolute -top-1 -right-1 bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-gray-800 leading-tight">{item.name}</h3>
              <p className="text-[11px] text-gray-400 font-bold uppercase mt-1">
                {item.selectedSize} <span className="mx-1">•</span> {item.color || 'DEFAULT'}
              </p>
            </div>
            <span className="text-sm font-bold text-gray-900">Rs {item.price.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-gray-200 pt-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-bold text-gray-900">Rs {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Shipping</span>
          <div className="text-right">
            <span className="font-bold text-gray-900">Rs {shipping.toLocaleString()}</span>
            <p className="text-[10px] text-gray-400">Standard Delivery</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-lg font-black block leading-none">Total</span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Including VAT</span>
          </div>
          <div className="text-right">
             <span className="text-xs font-bold text-blue-600 block">PKR</span>
             <span className="text-3xl font-black text-gray-900 tracking-tighter">Rs {total.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}