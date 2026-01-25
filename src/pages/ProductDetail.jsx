// import { useParams, Link } from "react-router-dom";
// import { products } from "../data/product";
// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaStar, FaShieldAlt, FaTruck } from "react-icons/fa";

// export default function ProductDetail() {
//   const { id } = useParams();
//   const product = products.find((p) => p.id === Number(id));
//   const [selectedSize, setSelectedSize] = useState("");

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     setSelectedSize("");
//   }, [id]);

//   if (!product) {
//     return (
//       <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
//         <h2 className="text-3xl font-bold text-gray-800">Product Not Found</h2>
//         <p className="mt-2 text-gray-500 italic">Looks like this item has vanished!</p>
//         <Link to="/" className="mt-6 px-6 py-2 bg-purple-800 text-white rounded-full hover:bg-purple-900 transition shadow-lg">
//           Return to Shop
//         </Link>
//       </div>
//     );
//   }

//   const handleAddToCart = () => {
//     if (product.sizes?.length && !selectedSize) {
//       alert("Please select a size first!");
//       return;
//     }
//     alert(`Success! ${product.name} added to cart.`);
//   };

//   return (
//     <div className="bg-white min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 py-6 md:px-8">
        
//         {/* Back Button & Breadcrumb */}
//         <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-purple-700 transition mb-8 group">
//           <FaChevronLeft className="mr-2 h-3 w-3 group-hover:-translate-x-1 transition-transform" />
//           Back to Collection
//         </Link>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
//           {/* Left: Sticky Image Gallery */}
//           <div className="lg:col-span-7">
//             <div className="sticky top-24 bg-gray-50 rounded-3xl overflow-hidden aspect-[4/5] flex items-center justify-center p-8 sm:p-12">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
//                 onError={(e) => { e.target.src = "https://via.placeholder.com/600x800?text=Product"; }}
//               />
//             </div>
//           </div>

//           {/* Right: Product Details */}
//           <div className="lg:col-span-5 flex flex-col justify-center">
//             <div className="space-y-2">
//               <div className="flex items-center gap-2">
//                 <span className="bg-purple-100 text-purple-700 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
//                   New Collection
//                 </span>
//                 <div className="flex items-center text-amber-500 text-sm ml-2">
//                   <FaStar /> <span className="text-gray-900 font-bold ml-1">4.8</span>
//                 </div>
//               </div>
//               <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
//                 {product.name}
//               </h1>
//             </div>

//             <div className="mt-6 flex items-baseline gap-4">
//               <span className="text-3xl font-black text-purple-800">
//                 Rs. {product.price.toLocaleString()}
//               </span>
//               {product.oldPrice && (
//                 <span className="text-xl text-gray-400 line-through">
//                   Rs. {product.oldPrice.toLocaleString()}
//                 </span>
//               )}
//             </div>

//             <div className="mt-8">
//               <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Description</h4>
//               <p className="mt-3 text-gray-600 leading-relaxed text-base">
//                 {product.description || "Elevate your everyday style with this premium piece. Designed for comfort and durability without compromising on the aesthetics."}
//               </p>
//             </div>

//             {/* Size Selection */}
//             {product.sizes && (
//               <div className="mt-8">
//                 <div className="flex justify-between items-center mb-4">
//                   <h4 className="text-sm font-bold text-gray-900 uppercase">Select Size</h4>
//                   <button className="text-xs text-purple-700 font-semibold underline">Size Guide</button>
//                 </div>
//                 <div className="flex flex-wrap gap-3">
//                   {product.sizes.map((s) => (
//                     <button
//                       key={s}
//                       onClick={() => setSelectedSize(s)}
//                       className={`h-12 w-14 rounded-xl border-2 text-sm font-bold transition-all flex items-center justify-center
//                         ${selectedSize === s 
//                           ? "border-purple-800 bg-purple-800 text-white shadow-md scale-105" 
//                           : "border-gray-100 bg-gray-50 text-gray-800 hover:border-purple-200"}`}
//                     >
//                       {s}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* CTA Buttons */}
//             <div className="mt-10 flex flex-col gap-4">
//               <button
//                 onClick={handleAddToCart}
//                 className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all active:scale-[0.98] shadow-xl shadow-gray-200"
//               >
//                 Add to Shopping Bag
//               </button>
//             </div>

//             {/* Trust Badges */}
//             <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
//               <div className="flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
//                   <FaTruck />
//                 </div>
//                 <span className="text-xs font-medium text-gray-600">Fast Delivery in 2-3 Days</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
//                   <FaShieldAlt />
//                 </div>
//                 <span className="text-xs font-medium text-gray-600">10-Day Easy Returns</span>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useParams, Link } from "react-router-dom";
import { products } from "../data/product";
import { useState, useEffect } from "react";
import { FaChevronLeft, FaStar, FaShieldAlt, FaTruck, FaTimes, FaTrash } from "react-icons/fa";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  
  // States for size and Cart drawer
  const [selectedSize, setSelectedSize] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("teezy_cart");
    if (savedCart) setCartItems(JSON.parse(savedCart));
    window.scrollTo(0, 0);
    setSelectedSize("");
  }, [id]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("teezy_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Product Not Found</h2>
        <Link to="/" className="mt-6 px-6 py-2 bg-purple-800 text-white rounded-full">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      alert("Please select a size first!");
      return;
    }
    
    const newItem = {
      ...product,
      selectedSize,
      cartId: Date.now(), // Unique ID for cart list
    };

    setCartItems((prev) => [...prev, newItem]);
    setIsBagOpen(true); // Open the drawer automatically
  };

  const removeItem = (cartId) => {
    setCartItems(cartItems.filter(item => item.cartId !== cartId));
  };

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="bg-white min-h-screen relative overflow-x-hidden">
      
      {/* ================= SHOPPING BAG DRAWER (Right Side) ================= */}
      <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isBagOpen ? "bg-black/50 opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setIsBagOpen(false)} />
      
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[60] shadow-2xl transform transition-transform duration-500 ease-in-out ${isBagOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center border-b pb-4">
            <h2 className="text-2xl font-black text-gray-900 uppercase italic">Your Bag ({cartItems.length})</h2>
            <button onClick={() => setIsBagOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><FaTimes size={20} /></button>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-500 mt-10 italic">Your bag is empty yrr...</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.cartId} className="flex gap-4 bg-gray-50 p-3 rounded-2xl">
                  <img src={item.image} className="h-20 w-16 object-cover rounded-lg" alt="" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-gray-900">{item.name}</h4>
                    <p className="text-xs text-gray-500 font-bold uppercase">Size: {item.selectedSize}</p>
                    <p className="text-purple-800 font-black mt-1">Rs. {item.price.toLocaleString()}</p>
                  </div>
                  <button onClick={() => removeItem(item.cartId)} className="text-gray-300 hover:text-red-500"><FaTrash size={14}/></button>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="pt-6 border-t">
              <div className="flex justify-between text-xl font-black mb-4 uppercase">
                <span>Total</span>
                <span>Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <button className="w-full bg-purple-800 text-white py-4 rounded-2xl font-bold hover:bg-purple-900 shadow-lg transition-transform active:scale-95">
                Checkout Now
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ================= MAIN PRODUCT DETAIL UI ================= */}
      <div className="max-w-7xl mx-auto px-4 py-6 md:px-8">
        
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-purple-700 transition mb-8 group">
          <FaChevronLeft className="mr-2 h-3 w-3 group-hover:-translate-x-1 transition-transform" />
          Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Sticky Image Gallery */}
          <div className="lg:col-span-7">
            <div className="sticky top-24 bg-gray-50 rounded-3xl overflow-hidden aspect-[4/5] flex items-center justify-center p-8 sm:p-12">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-700"
                onError={(e) => { e.target.src = "https://via.placeholder.com/600x800?text=Product"; }}
              />
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="bg-purple-100 text-purple-700 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  New Collection
                </span>
                <div className="flex items-center text-amber-500 text-sm ml-2">
                  <FaStar /> <span className="text-gray-900 font-bold ml-1">4.8</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                {product.name}
              </h1>
            </div>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="text-3xl font-black text-purple-800">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <span className="text-xl text-gray-400 line-through">
                  Rs. {product.oldPrice.toLocaleString()}
                </span>
              )}
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">Description</h4>
              <p className="mt-3 text-gray-600 leading-relaxed text-base">
                {product.description || "Elevate your everyday style with this premium piece. Designed for comfort and durability."}
              </p>
            </div>

            {/* Size Selection */}
            {product.sizes && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-sm font-bold text-gray-900 uppercase">Select Size</h4>
                  <button className="text-xs text-purple-700 font-semibold underline">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`h-12 w-14 rounded-xl border-2 text-sm font-bold transition-all flex items-center justify-center
                        ${selectedSize === s 
                          ? "border-purple-800 bg-purple-800 text-white shadow-md scale-105" 
                          : "border-gray-100 bg-gray-50 text-gray-800 hover:border-purple-200"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col gap-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all active:scale-[0.98] shadow-xl shadow-gray-200"
              >
                Add to Shopping Bag
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 pt-8 border-t border-gray-100 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                  <FaTruck />
                </div>
                <span className="text-xs font-medium text-gray-600">Fast Delivery in 2-3 Days</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <FaShieldAlt />
                </div>
                <span className="text-xs font-medium text-gray-600">10-Day Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}