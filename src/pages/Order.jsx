import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function OrderSuccess() {
  const location = useLocation();
  const orderData = location.state?.orderData;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!orderData) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 font-sans">
        <p className="mb-4 text-gray-400 italic">No order data found.</p>
        <Link to="/shop" className="text-sm font-bold tracking-[2px] border-b-2 border-black pb-1 uppercase">
          Back to Shop
        </Link>
      </div>
    );
  }

  const { id, total, items, customerEmail, address } = orderData;

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-16 px-4 sm:px-6 font-sans selection:bg-green-100">
      <div className="max-w-[600px] mx-auto bg-white rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="pt-16 pb-8 text-center">
          <div className="flex justify-center mb-8">
            <div className="success-checkmark">
              <div className="check-icon">
                <span className="icon-line line-tip"></span>
                <span className="icon-line line-long"></span>
                <div className="icon-circle"></div>
              </div>
            </div>
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight leading-none uppercase italic">
            Success!
          </h1>
          <p className="mt-4 text-gray-500 font-medium tracking-wide">
            Order <span className="text-black font-bold">#{id?.slice(-8).toUpperCase()}</span> is confirmed
          </p>
        </div>

        {/* Status Tracker - Cleaner version */}
        <div className="mx-10 mb-8 px-6 py-4 bg-gray-50 rounded-2xl flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Current Status</span>
              <span className="text-xs font-bold text-green-600 flex items-center gap-1.5 mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Verifying Order
              </span>
            </div>
            <div className="h-8 w-[1px] bg-gray-200"></div>
            <div className="text-right flex flex-col">
              <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Payment</span>
              <span className="text-xs font-bold text-gray-900 uppercase mt-1">Cash on Delivery</span>
            </div>
        </div>

        {/* Order Items */}
        <div className="px-10 pb-6">
          <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[3px] mb-6">Order Summary</h3>
          <div className="space-y-5">
            {items?.map((item) => (
              <div key={item.cartId} className="flex items-center gap-5">
                <div className="w-14 h-14 bg-gray-50 rounded-xl overflow-hidden shrink-0 border border-gray-100">
                  <img src={item.image} alt="" className="w-full h-full object-contain p-1" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-gray-900 truncate uppercase">{item.name}</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Size: <span className="text-black font-bold">{item.selectedSize}</span> • Qty: <span className="text-black font-bold">{item.quantity}</span>
                  </p>
                </div>
                <p className="text-sm font-bold text-gray-900 italic">Rs {item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>

          {/* Shipping & Total */}
          <div className="mt-10 pt-8 border-t border-gray-100 space-y-4">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shipping To</span>
                <p className="text-xs font-medium text-gray-700 text-right max-w-[60%] leading-relaxed">
                  {address}
                </p>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-sm font-black text-gray-900 uppercase italic">Grand Total</span>
                <span className="text-2xl font-black text-gray-900 italic tracking-tighter">
                  Rs {total.toLocaleString()}
                </span>
              </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="px-10 pb-12 mt-4">
          <Link to="/shop" className="block w-full py-4 bg-black text-white text-center rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gray-800 transition-all active:scale-[0.98]">
            Continue Shopping
          </Link>
          <div className="mt-8 text-center">
             <p className="text-[10px] font-medium text-gray-400">
               A verification call will be sent to <span className="text-gray-900 font-bold underline decoration-green-400">{customerEmail}</span>
             </p>
          </div>
        </div>
      </div>

      {/* Simplified CSS */}
      <style>{`
        .success-checkmark { width: 80px; height: 80px; margin: 0 auto; }
        .check-icon { 
          width: 80px; height: 80px; position: relative; border-radius: 50%; 
          border: 4px solid #22c55e; box-sizing: content-box; 
        }
        .check-icon .icon-line {
          height: 5px; background-color: #22c55e; display: block;
          border-radius: 2px; position: absolute; z-index: 10;
        }
        .check-icon .icon-line.line-tip {
          top: 46px; left: 14px; width: 25px; transform: rotate(45deg);
          animation: icon-line-tip 0.75s;
        }
        .check-icon .icon-line.line-long {
          top: 38px; right: 8px; width: 47px; transform: rotate(-45deg);
          animation: icon-line-long 0.75s;
        }
        .check-icon .icon-circle {
          top: -4px; left: -4px; width: 80px; height: 80px;
          border-radius: 50%; border: 4px solid rgba(34, 197, 94, 0.1);
          position: absolute;
        }
        @keyframes icon-line-tip {
          0% { width: 0; left: 1px; top: 19px; }
          100% { width: 25px; left: 14px; top: 46px; }
        }
        @keyframes icon-line-long {
          0% { width: 0; right: 46px; top: 54px; }
          100% { width: 47px; right: 8px; top: 38px; }
        }
      `}</style>
    </div>
  );
}