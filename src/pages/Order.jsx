import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Footer from '../components/Footer';
export default function OrderSuccess() {
  const location = useLocation();
  const orderId = location.state?.orderId || "74291"; // Default agar state na mile

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
      <div className="max-w-[550px] w-full text-center space-y-8 animate-in fade-in zoom-in duration-500">
        
        {/* Animated Checkmark Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <svg 
              className="w-10 h-10 text-green-600 animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Text Content */}
        <div className="space-y-3">
          <p className="text-[#005bd3] font-medium text-sm">Thank you for your purchase!</p>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Your order is confirmed</h1>
          <p className="text-gray-500 text-[15px] leading-relaxed">
            We've accepted your order and we're getting it ready. A confirmation email has been sent to your inbox.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 text-left space-y-4">
          <div className="flex justify-between items-center border-b border-gray-200 pb-3">
            <span className="text-gray-600 text-sm">Order number</span>
            <span className="font-bold text-gray-900">#SHP-{orderId}</span>
          </div>
          
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-gray-900">Shipping updates</h4>
            <p className="text-sm text-gray-500">You’ll get shipping and delivery updates by email and text message.</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link 
            to="/shop" 
            className="w-full py-4 bg-[#005bd3] hover:bg-[#004bb4] text-white font-semibold rounded-md transition-all text-[15px] shadow-lg shadow-blue-100"
          >
            Continue shopping
          </Link>
          <p className="text-[13px] text-gray-400 mt-4">
            Need help? <Link to="/contact" className="text-[#005bd3] hover:underline font-medium">Contact us</Link>
          </p>
        </div>

        {/* Footer Brand */}
        <div className="pt-10 border-t border-gray-100">
          <p className="text-[11px] text-gray-400 uppercase tracking-[2px] font-bold">Your Brand Name</p>
        </div>
      </div>


      <Footer/>
    </div>

  );
}