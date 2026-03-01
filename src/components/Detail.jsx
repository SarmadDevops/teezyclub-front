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

    // ✅ Clear cart & backup after successful order
    clearCartBackup();
    clearCart();

    // ✅ Navigate to order-slip with order data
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
  
  <Link to="/shop" className="block text-center text-sm font-medium text-gray-500 hover:text-black transition-colors">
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
            {/* <div className="relative w-20 h-20 bg-white border border-gray-100 rounded-xl shrink-0 overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
             <img 
  src={item.image} 
  alt={item.name} 
  className="w-full h-full object-contain p-1" 
/>
              <span className="absolute -top-1 -right-1 bg-black text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                {item.quantity}
              </span>
            </div> */}
            <div className="relative w-20 h-20 bg-white border border-gray-100 rounded-xl shrink-0 shadow-sm group-hover:shadow-md transition-shadow flex items-center justify-center">
  
  {/* IMAGE */}
  <img 
    src={item.image} 
    alt={item.name} 
    className="max-w-full max-h-full object-contain p-1"
  />

  {/* COUNTER BADGE */}
  <div className="absolute top-1 right-1 bg-black text-white min-w-[22px] h-[22px] px-1 rounded-full flex items-center justify-center text-[10px] font-bold shadow-md">
    {item.quantity}
  </div>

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