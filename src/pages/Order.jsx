// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Check, Truck, Package, ArrowRight, Printer } from 'lucide-react';

// export default function OrderSuccess() {
//   const location = useLocation();
//   const orderData = location.state?.orderData;

//   if (!orderData) {
//     return (
//       <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
//         <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
//           <Package className="text-gray-300" size={32} />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-900">No order found</h2>
//         <Link to="/shop" className="mt-4 text-blue-600 font-semibold hover:underline">Return to Store</Link>
//       </div>
//     );
//   }

//   const { id, total, items, customerEmail, address } = orderData;

//   return (
//     <div className="min-h-screen bg-[#F9FAFB] py-12 px-4 sm:px-6 lg:px-8 font-sans antialiased">
//       <div className="max-w-3xl mx-auto">
        
//         {/* Top Celebration Section */}
//         <div className="text-center mb-12">
//           <div className="relative inline-block">
//             {/* Pulse Animation */}
//             <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-75"></div>
//             <div className="relative w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-200">
//               <Check className="text-white w-10 h-10" strokeWidth={3} />
//             </div>
//           </div>
//           <h1 className="mt-8 text-4xl font-black text-gray-900 tracking-tight">Success!</h1>
//           <p className="mt-3 text-lg text-gray-500">Your order is on its way to your wardrobe.</p>
//         </div>

//         {/* Main Glass Card */}
//         <div className="bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
          
//           {/* Order Meta Header */}
//           <div className="bg-gray-50/50 px-8 py-6 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
//             <div>
//               <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[2px]">Order Reference</span>
//               <p className="text-lg font-mono font-bold text-gray-900">#{id.toUpperCase()}</p>
//             </div>
//             <div className="flex gap-3">
//                <button onClick={() => window.print()} className="p-3 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-colors shadow-sm">
//                   <Printer size={18} className="text-gray-600" />
//                </button>
//                <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-2xl text-xs font-bold flex items-center border border-blue-100">
//                  <Truck size={14} className="mr-2" /> Out for Delivery soon
//                </div>
//             </div>
//           </div>

//           <div className="p-8">
//             {/* Items List */}
//             <div className="space-y-6">
//               {items?.map((item) => (
//                 <div key={item.cartId} className="flex items-center gap-6 group">
//                   <div className="relative w-24 h-28 bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 transition-transform group-hover:scale-105 duration-300">
//                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
//                   </div>
//                   <div className="flex-1">
//                     <h3 className="text-[16px] font-bold text-gray-900">{item.name}</h3>
//                     <div className="mt-2 flex flex-wrap gap-2">
//                       <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full uppercase">Size {item.selectedSize}</span>
//                       <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full uppercase">{item.color}</span>
//                       <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full uppercase">Qty {item.quantity}</span>
//                     </div>
//                   </div>
//                   <p className="text-lg font-bold text-gray-900">Rs {item.price.toLocaleString()}</p>
//                 </div>
//               ))}
//             </div>

//             {/* Summary Bento Blocks */}
//             <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="bg-gray-50 p-6 rounded-[24px] border border-gray-100">
//                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Shipping To</p>
//                 <p className="text-sm font-medium text-gray-700 leading-relaxed">{address}</p>
//               </div>
//               <div className="bg-gray-900 p-6 rounded-[24px] text-white flex flex-col justify-center">
//                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount (COD)</p>
//                 <p className="text-3xl font-black">{total}</p>
//               </div>
//             </div>
//           </div>

//           {/* Footer Notice */}
//           <div className="px-8 py-5 bg-[#005bd3] text-white text-center overflow-hidden relative">
//              <p className="text-xs font-bold tracking-wide animate-pulse">
//                 Verification call/SMS will be sent to confirm your order.
//              </p>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
//           <Link to="/shop" className="group flex items-center gap-2 px-8 py-4 bg-white border-2 border-gray-900 text-gray-900 font-bold rounded-2xl hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-lg">
//             Continue Shopping
//             <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
//           </Link>
//           <p className="text-gray-400 text-sm">Need help? <Link to="/contact" className="text-gray-900 font-bold underline">Support</Link></p>
//         </div>

//         {/* Brand Label */}
//         <div className="mt-16 text-center">
//           <p className="text-[11px] font-black text-gray-300 uppercase tracking-[8px]">TEEZY CLUB</p>
//         </div>

//       </div>
//     </div>
//   );
// }
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state?.orderData;

  // Agar directly URL se aaye (no state), shop pe bhejo
  if (!orderData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <p className="text-gray-500">No order found.</p>
          <Link to="/shop" className="text-[#005bd3] underline text-sm">Go to Shop</Link>
        </div>
      </div>
    );
  }

  const { id, total, items, customerName, customerEmail, address } = orderData;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
      <div className="max-w-[580px] w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">

        {/* Animated Checkmark */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center shadow-md">
            <svg className="w-10 h-10 text-green-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Header Text */}
        <div className="space-y-3">
          <p className="text-[#005bd3] font-semibold text-sm uppercase tracking-widest">Thank you for your purchase!</p>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Your order is confirmed</h1>
          <p className="text-gray-500 text-[14px] leading-relaxed">
            A confirmation email has been sent to <span className="font-semibold text-gray-700">{customerEmail}</span>
          </p>
        </div>

        {/* Order Summary Card */}
        <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden text-left shadow-sm">

          {/* Order ID + Customer */}
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
            <div>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold">Order ID</p>
              <p className="text-[13px] font-black text-gray-900 mt-0.5 break-all">#{id}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold">Customer</p>
              <p className="text-[13px] font-semibold text-gray-900 mt-0.5">{customerName}</p>
            </div>
          </div>

          {/* Order Items */}
          <div className="px-6 py-4 space-y-4">
            <p className="text-[11px] font-black uppercase tracking-widest text-gray-400">Order Items</p>
            {items?.map((item) => (
              <div key={item.cartId} className="flex items-center gap-4">
                {/* Product Image */}
                <div className="w-14 h-14 bg-white border border-gray-100 rounded-xl overflow-hidden shrink-0 shadow-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-bold text-gray-900 truncate">{item.name}</p>
                  <div className="flex gap-2 mt-1">
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase">
                      Size: {item.selectedSize || "N/A"}
                    </span>
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold uppercase">
                      {item.color || "Default"}
                    </span>
                    <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-bold">
                      Qty: {item.quantity}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <p className="text-[13px] font-bold text-gray-900 whitespace-nowrap">
                  Rs {(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          {/* Total + Address */}
          <div className="px-6 py-4 bg-white border-t border-gray-100 space-y-3">
            {address && (
              <div className="flex justify-between text-[13px]">
                <span className="text-gray-500">Delivery Address</span>
                <span className="font-semibold text-gray-800 text-right max-w-[60%]">{address}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="text-[15px] font-black text-gray-900">Total</span>
              <span className="text-[18px] font-black text-[#005bd3]">{total}</span>
            </div>
          </div>

          {/* COD Notice */}
          <div className="px-6 py-4 bg-blue-50 border-t border-blue-100">
            <p className="text-[12px] text-blue-700 font-semibold text-center">
              📦 Cash on Delivery — You will receive an SMS or a call to confirm your order.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            to="/shop"
            className="w-full py-4 bg-[#005bd3] hover:bg-[#004bb4] text-white font-bold rounded-xl transition-all text-[14px] shadow-lg shadow-blue-100 uppercase tracking-widest"
          >
            Continue Shopping
          </Link>
          <p className="text-[12px] text-gray-400">
            Need help?{" "}
            <Link to="/contact" className="text-[#005bd3] hover:underline font-semibold">
              Contact us
            </Link>
          </p>
        </div>

        {/* Brand Footer */}
        <div className="pt-6 border-t border-gray-100">
          <p className="text-[11px] text-gray-400 uppercase tracking-[3px] font-bold">TEEZY CLUB</p>
        </div>

      </div>

    
    </div>
  );
}