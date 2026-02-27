
// import { useParams, Link } from "react-router-dom";
// import { products } from "../data/product";
// import { useState, useEffect } from "react";
// import { useCart } from "../context/CartContext";
// import ReviewModal from "../components/ReviewModal"; 
// import Footer from "../components/Footer";
// export default function ProductDetail() {
//   const { id } = useParams();
//   const product = products.find((p) => p.id === Number(id));
//   const [selectedSize, setSelectedSize] = useState("25");
//   const [quantity, setQuantity] = useState(1);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const { addToCart } = useCart();

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
//   }, [id, isModalOpen]);

//   if (!product) return null;

//   return (
// <div>

//       <div className="bg-white min-h-screen text-[#000] font-sans antialiased">
      
//       {/* Full Width Container - Margin removed for edges */}
//       <div className="w-full px-6 lg:px-16 py-10">
        
//         <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          
//           {/* IMAGE SECTION - Wider for full width look */}
//           <div className="w-full md:w-[55%]">
//             <div className="bg-[#fff] border border-gray-100 overflow-hidden shadow-sm">
//               <img src={product.image} alt={product.name} className="w-full h-auto object-contain" />
//             </div>
//           </div>

//           {/* CONTENT SECTION */}
//           <div className="w-full md:w-[45%] flex flex-col">
//             <h1 className="text-[26px] font-bold uppercase tracking-tight leading-tight">{product.name}</h1>
            
//             <div className="mt-3">
//               <button 
//                 onClick={() => setIsModalOpen(true)} 
//                 className="text-[13px] font-semibold underline text-[#333] hover:text-black transition"
//               >
//                 Write a review
//               </button>
//             </div>

//             <div className="mt-6 text-[#888] text-[12px] tracking-tight uppercase">
//               {product.sku || "BCH010018203325"}
//             </div>

//             <div className="mt-6 flex items-center gap-4">
//               <span className="text-[16px] text-[#888] line-through">Rs.3,799.00</span>
//               <span className="text-[20px] font-bold text-black">Rs.2,849.00</span>
//               <span className="bg-black text-white text-[11px] font-bold px-3 py-1 flex items-center h-7 font-sans tracking-tighter">25% OFF</span>
//             </div>

//             <hr className="mt-8 border-gray-200" />

//             {/* Selection UI */}
//             <div className="mt-8">
//               <div className="flex justify-between items-center mb-4">
//                 <span className="text-[11px] font-bold uppercase tracking-widest text-[#1a1a1a]">Color</span>
//                 <Link to={"/size-guide"}>
//                   <button className="text-[11px] font-bold underline uppercase tracking-widest">Size Chart</button>
//                 </Link>
//               </div>
//               <div className="w-[110px] h-[48px] bg-black text-white flex items-center justify-center text-[11px] font-bold uppercase tracking-[0.1em]">
//                 Grey
//               </div>
//             </div>

//             <div className="mt-10">
//               <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">Size</span>
//               <div className="flex flex-wrap gap-2">
//                 {["25", "26", "27", "28", "29", "30"].map((size) => (
//                   <button 
//                     key={size} 
//                     onClick={() => setSelectedSize(size)} 
//                     className={`h-[52px] w-[85px] border text-[13px] transition-all flex items-center justify-center ${selectedSize === size ? "bg-black text-white border-black font-bold" : "bg-white text-black border-gray-200 hover:border-black"}`}
//                   >
//                     {size}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="mt-10">
//               <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">Quantity</span>
//               <div className="flex items-center border border-gray-300 w-[170px] h-[56px]">
//                 <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-14 h-full text-gray-400 text-lg hover:text-black">—</button>
//                 <span className="flex-1 text-center text-[14px] font-bold border-x border-gray-100">{quantity}</span>
//                 <button onClick={() => setQuantity(q => q + 1)} className="w-14 h-full text-gray-400 text-lg hover:text-black">+</button>
//               </div>
//             </div>

//             <div className="mt-12">
//               <button 
//                 onClick={() => addToCart(product, selectedSize, quantity)} 
//                 className="w-full bg-black text-white py-[22px] text-[13px] font-bold uppercase tracking-[0.3em] active:scale-[0.98] transition-all"
//               >
//                 Add to Bag
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* BOTTOM SECTION */}
//         <div className="mt-24 border-t border-gray-200 pt-16">
//           <div className="max-w-4xl">
//             <h4 className="text-[13px] font-bold uppercase tracking-[0.2em] mb-8 text-black">Product Details</h4>
//             <p className="leading-[2] text-[15px] text-[#555] font-light">
//               Designed specifically for growing feet, featuring a breathable lining and high-traction outsole. 
//               Perfect for school, sports, and casual everyday wear. Crafted with premium materials to ensure 
//               maximum comfort throughout the day.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Review Modal */}
//       <ReviewModal 
//         isOpen={isModalOpen} 
//         onClose={() => setIsModalOpen(false)} 
//         product={product} 
//       />
//     </div>
//     <Footer/>
// </div>
    
//   );
// }


import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import ReviewModal from "../components/ReviewModal"; 
import Footer from "../components/Footer";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("25");
  const [quantity, setQuantity] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { addToCart } = useCart();

  // ✅ Fetch single product from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
  }, [id, isModalOpen]);

  if (!product) return <p className="text-center py-20">Loading...</p>;

  return (
    <div className="bg-white min-h-screen text-[#000] font-sans antialiased">

      <div className="w-full px-6 lg:px-16 py-10">
        
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">

          {/* IMAGE SECTION */}
          <div className="w-full md:w-[55%]">
            <div className="bg-[#fff] border border-gray-100 overflow-hidden shadow-sm">
              <img src={product.image} alt={product.name} className="w-full h-auto object-contain" />
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className="w-full md:w-[45%] flex flex-col">
            <h1 className="text-[26px] font-bold uppercase tracking-tight leading-tight">{product.name}</h1>

            <div className="mt-3">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="text-[13px] font-semibold underline text-[#333] hover:text-black transition"
              >
                Write a review
              </button>
            </div>

            <div className="mt-6 text-[#888] text-[12px] tracking-tight uppercase">
              {product.sku || "BCH010018203325"}
            </div>

            <div className="mt-6 flex items-center gap-4">
              {product.oldPrice && <span className="text-[16px] text-[#888] line-through">Rs.{product.oldPrice.toLocaleString()}</span>}
              <span className="text-[20px] font-bold text-black">Rs.{product.price.toLocaleString()}</span>
              {product.sale && (
                <span className="bg-black text-white text-[11px] font-bold px-3 py-1 flex items-center h-7 font-sans tracking-tighter">SALE</span>
              )}
            </div>

            <hr className="mt-8 border-gray-200" />

            {/* Color Selection */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#1a1a1a]">Color</span>
                <Link to={"/size-guide"}>
                  <button className="text-[11px] font-bold underline uppercase tracking-widest">Size Chart</button>
                </Link>
              </div>
              <div className="w-[110px] h-[48px] bg-black text-white flex items-center justify-center text-[11px] font-bold uppercase tracking-[0.1em]">
                {product.color || "Grey"}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-10">
              <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">Size</span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSize(size)} 
                    className={`h-[52px] w-[85px] border text-[13px] transition-all flex items-center justify-center ${
                      selectedSize === size 
                        ? "bg-black text-white border-black font-bold" 
                        : "bg-white text-black border-gray-200 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-10">
              <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">Quantity</span>
              <div className="flex items-center border border-gray-300 w-[170px] h-[56px]">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="w-14 h-full text-gray-400 text-lg hover:text-black">—</button>
                <span className="flex-1 text-center text-[14px] font-bold border-x border-gray-100">{quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)} className="w-14 h-full text-gray-400 text-lg hover:text-black">+</button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-12">
              <button 
                onClick={() => addToCart(product, selectedSize, quantity)} 
                className="w-full bg-black text-white py-[22px] text-[13px] font-bold uppercase tracking-[0.3em] active:scale-[0.98] transition-all"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-24 border-t border-gray-200 pt-16">
          <div className="max-w-4xl">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.2em] mb-8 text-black">Product Details</h4>
            <p className="leading-[2] text-[15px] text-[#555] font-light">{product.description}</p>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <ReviewModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={product} 
      />

      <Footer />
    </div>
  );
}