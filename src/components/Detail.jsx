
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Information() {
  const { cart, clearCart, clearCartBackup, restoreCartFromBackup } = useCart();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 149;
  const total = subtotal + shipping;

  const handleCompleteOrder = (e) => {
    e.preventDefault();

    // 1. Pehle storage se backup delete karein taake useEffect restore na kare
    sessionStorage.removeItem("teezy_cart_backup");
    clearCartBackup();

    // 2. Cart ko khali karein
    clearCart();

    // 3. Ab redirect karein (Success page par)
    navigate("/order-slip");
  };

  // Restoration logic: Agar user page band kare ya back jaye baghair order complete kiye
  useEffect(() => {
    return () => {
      try {
        const hasBackup = sessionStorage.getItem("teezy_cart_backup");
        if (hasBackup) {
          restoreCartFromBackup();
        }
      } catch (err) {
        console.error("Restoration error:", err);
      }
    };
  }, [restoreCartFromBackup]);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#333]">
      <div className="flex flex-col lg:flex-row flex-1">
        
        {/* LEFT SIDE: FORM */}
        <div className="w-full lg:w-[58%] px-6 py-8 lg:px-20 lg:py-12 border-r border-gray-200">
          <div className="max-w-[580px] ml-auto">
            
            <form onSubmit={handleCompleteOrder} className="space-y-8">
              {/* Contact Section */}
              <section>
                <div className="flex justify-between items-center mb-2">
                  <h2 className="text-[17px] font-semibold">Contact</h2>
                  <button type="button" onClick={() => navigate("/login")} className="text-[12px] text-[#005bd3] underline">
                    Sign in
                  </button>
                </div>
                <input 
                  required
                  type="email" 
                  placeholder="Email" 
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#005bd3] outline-none text-[14px]" 
                />
              </section>

              {/* Delivery Section */}
              <section>
                <h2 className="text-[17px] font-semibold mb-3">Delivery</h2>
                <div className="space-y-3">
                  <select className="w-full p-3 border border-gray-300 rounded-md text-[14px] bg-white">
                    <option>Pakistan</option>
                  </select>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <input required type="text" placeholder="First name" className="p-3 border border-gray-300 rounded-md text-[14px]" />
                    <input required type="text" placeholder="Last name" className="p-3 border border-gray-300 rounded-md text-[14px]" />
                  </div>

                  <input required type="text" placeholder="Address" className="w-full p-3 border border-gray-300 rounded-md text-[14px]" />
                  <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full p-3 border border-gray-300 rounded-md text-[14px]" />
                  
                  <div className="grid grid-cols-2 gap-3">
                    <input required type="text" placeholder="City" className="p-3 border border-gray-300 rounded-md text-[14px]" />
                    <input type="text" placeholder="Postal code (optional)" className="p-3 border border-gray-300 rounded-md text-[14px]" />
                  </div>
                  
                  <input required type="tel" placeholder="Phone" className="w-full p-3 border border-gray-300 rounded-md text-[14px]" />
                </div>
              </section>

              {/* Payment Section */}
              <section>
                <h2 className="text-[17px] font-semibold">Payment</h2>
                <div className="border border-[#005bd3] rounded-md overflow-hidden mt-3">
                  <div className="p-4 bg-[#f0f5ff] font-semibold text-[13px]">
                    Cash on Delivery (COD)
                  </div>
                  <div className="p-4 bg-[#f9f9f9] text-[11px] text-gray-600 uppercase">
                    Aapko order confirm karne ke liye SMS ya Call mosool hogi.
                  </div>
                </div>
              </section>

              {/* Submit Button (Link removed) */}
              <button 
                type="submit" 
                className="w-full mt-4 py-4 bg-[#005bd3] hover:bg-[#004bb5] text-white font-bold rounded-md text-[15px] transition-all active:scale-[0.98]"
              >
                Complete order
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE: SUMMARY */}
        <div className="w-full lg:w-[42%] bg-[#fafafa] px-6 py-8 lg:px-12 lg:py-12">
          <div className="max-w-[420px]">
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.cartId} className="flex items-center gap-4">
                  <div className="relative w-16 h-16 bg-white border border-gray-200 rounded-md">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[11px]">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[13px] font-semibold">{item.name}</h3>
                    <p className="text-[11px] text-gray-500">{item.selectedSize} / {item.color || 'DEFAULT'}</p>
                  </div>
                  <span className="text-[13px] font-medium">Rs {item.price.toLocaleString()}.00</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 py-4 space-y-2">
              <div className="flex justify-between text-[13px]">
                <span>Subtotal</span>
                <span className="font-semibold">Rs {subtotal.toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span>Shipping</span>
                <span className="font-semibold">Rs {shipping}.00</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
              <span className="text-[17px] font-bold">Total</span>
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] text-gray-500">PKR</span>
                <span className="text-[20px] font-bold">Rs {total.toLocaleString()}.00</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}