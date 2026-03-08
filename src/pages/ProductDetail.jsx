// import { useParams, Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useCart } from "../context/CartContext";
// import ReviewModal from "../components/ReviewModal";
// import Footer from "../components/Footer";

// export default function ProductDetail() {
//   const { id } = useParams();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   const [selectedSize, setSelectedSize] = useState("25");
//   const [quantity, setQuantity] = useState(1);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const baseURL = "https://teezy-club-backend.vercel.app";


//   // ✅ Is function ko component ke andar top par add karein
// const addNewReview = (newReview) => {
//   setReviews((prev) => [newReview, ...prev]);
// };
//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const { data } = await axios.get(
//           `https://teezy-club-backend.vercel.app/api/products/${id}`
//         );

//         setProduct(data);
//         setSelectedSize(data.sizes?.[0] || "25");

//         const { data: reviewsData } = await axios.get(
//           `https://teezy-club-backend.vercel.app/api/reviews/${id}`
//         );
//         setReviews(reviewsData);
//       } catch (error) {
//         console.error("Failed to fetch product:", error);
//       }
//     };

//     fetchProduct();
//     window.scrollTo(0, 0);
//   }, [id]);

//   useEffect(() => {
//     document.body.style.overflow = isModalOpen ? "hidden" : "unset";
//   }, [isModalOpen]);

//   if (!product)
//     return <p className="text-center py-20">Loading...</p>;

//   // ✅ Proper full image URL
//   const productImage = product.image?.startsWith("http")
//     ? product.image
//     : `${baseURL}${product.image}`;

//   const handleAddToCart = () => {
//     const updatedProduct = {
//       ...product,
//       image: productImage, // ✅ ensure full URL in cart
//     };

//     addToCart(updatedProduct, selectedSize, quantity);
//   };

//   return (
//     <div className="bg-white min-h-screen text-[#000] font-sans antialiased">
//       <div className="w-full px-6 lg:px-16 py-10">
//         <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">

//           {/* IMAGE SECTION */}
//           <div className="w-full md:w-[55%]">
//             <div className="bg-[#fff] border border-gray-100 overflow-hidden shadow-sm">
//               <img
//                 src={productImage}
//                 alt={product.name}
//                 className="w-full h-auto object-contain"
//               />
//             </div>
//           </div>

//           {/* CONTENT SECTION */}
//           <div className="w-full md:w-[45%] flex flex-col">
//             <h1 className="text-[26px] font-bold uppercase tracking-tight leading-tight">
//               {product.name}
//             </h1>

//             <div className="mt-3">
//               <button
//                 onClick={() => setIsModalOpen(true)}
//                 className="text-[13px] font-semibold underline text-[#333] hover:text-black transition"
//               >
//                 Write a review
//               </button>
//             </div>

//             <div className="mt-6 text-[#888] text-[12px] tracking-tight uppercase">
//               {product.sku || product.id}
//             </div>

//             <div className="mt-6 flex items-center gap-4">
//               {product.oldPrice && (
//                 <span className="text-[16px] text-[#888] line-through">
//                   Rs.{product.oldPrice.toLocaleString()}
//                 </span>
//               )}

//               <span className="text-[20px] font-bold text-black">
//                 Rs.{product.price.toLocaleString()}
//               </span>

//               {product.sale && (
//                 <span className="bg-black text-white text-[11px] font-bold px-3 py-1 flex items-center h-7 tracking-tighter">
//                   SALE
//                 </span>
//               )}
//             </div>

//             <hr className="mt-8 border-gray-200" />

//             {/* Color Selection */}
//             <div className="mt-8">
//               <div className="flex justify-between items-center mb-4">
//                 <span className="text-[11px] font-bold uppercase tracking-widest text-[#1a1a1a]">
//                   Color
//                 </span>
//                 <Link to="/size-guide">
//                   <button className="text-[11px] font-bold underline uppercase tracking-widest">
//                     Size Chart
//                   </button>
//                 </Link>
//               </div>

//               <div className="w-[110px] h-[48px] bg-black text-white flex items-center justify-center text-[11px] font-bold uppercase tracking-[0.1em]">
//                 {product.color || "Grey"}
//               </div>
//             </div>

//             {/* Size Selection */}
//             <div className="mt-10">
//               <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">
//                 Size
//               </span>

//               <div className="flex flex-wrap gap-2">
//                 {product.sizes?.map((size) => (
//                   <button
//                     key={size}
//                     onClick={() => setSelectedSize(size)}
//                     className={`h-[52px] w-[85px] border text-[13px] transition-all flex items-center justify-center ${
//                       selectedSize === size
//                         ? "bg-black text-white border-black font-bold"
//                         : "bg-white text-black border-gray-200 hover:border-black"
//                     }`}
//                   >
//                     {size}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Quantity */}
//             <div className="mt-10">
//               <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">
//                 Quantity
//               </span>

//               <div className="flex items-center border border-gray-300 w-[170px] h-[56px]">
//                 <button
//                   onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                   className="w-14 h-full text-gray-400 text-lg hover:text-black"
//                 >
//                   —
//                 </button>

//                 <span className="flex-1 text-center text-[14px] font-bold border-x border-gray-100">
//                   {quantity}
//                 </span>

//                 <button
//                   onClick={() => setQuantity((q) => q + 1)}
//                   className="w-14 h-full text-gray-400 text-lg hover:text-black"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>

//             {/* Add to Cart */}
//             <div className="mt-12">
//               <button
//                 onClick={handleAddToCart}
//                 className="w-full bg-black text-white py-[22px] text-[13px] font-bold uppercase tracking-[0.3em] active:scale-[0.98] transition-all"
//               >
//                 Add to Bag
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Product Description */}
//         <div className="mt-24 border-t border-gray-200 pt-16">
//           <div className="max-w-4xl">
//             <h4 className="text-[13px] font-bold uppercase tracking-[0.2em] mb-8 text-black">
//               Product Details
//             </h4>
//             <p className="leading-[2] text-[15px] text-[#555] font-light">
//               {product.description}
//             </p>
//           </div>
//         </div>

//         {/* Reviews */}
//        {/* --- ENHANCED REVIEWS SECTION --- */}
// <div className="mt-20 border-t border-gray-100 pt-16 pb-20">
//   <div className="max-w-4xl">
//     <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
//       <div>
//         <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-black mb-2">
//           Customer Reviews ({reviews.length})
//         </h4>
//         <div className="flex items-center gap-2">
//           <div className="flex text-amber-400 text-sm">
//             {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
//           </div>
//           <span className="text-[12px] text-gray-400 font-medium">Verified Community Feedback</span>
//         </div>
//       </div>
      
//       <button 
//         onClick={() => setIsModalOpen(true)}
//         className="border-2 border-black text-black px-8 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all active:scale-95"
//       >
//         Write A Review
//       </button>
//     </div>

//     {reviews.length === 0 ? (
//       <div className="py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center">
//         <p className="text-gray-400 text-sm italic">Be the first to share your experience!</p>
//       </div>
//     ) : (
//       <div className="space-y-6">
//         {reviews.map((r) => (
//           <div
//             key={r._id}
//             className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow"
//           >
//             <div className="flex justify-between items-start mb-4">
//               <div className="flex items-center gap-3">
//                 {/* Initial Avatar */}
//                 <div className="w-10 h-10 bg-purple-50 text-purple-700 rounded-full flex items-center justify-center font-bold text-xs border border-purple-100">
//                   {r.name?.charAt(0).toUpperCase()}
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-gray-900 leading-none">{r.name}</p>
//                   <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter mt-1.5 flex items-center gap-1">
//                     <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Verified Buyer
//                   </p>
//                 </div>
//               </div>
//               <div className="flex text-amber-400 text-[10px]">
//                 {[...Array(5)].map((_, i) => (
//                   <span key={i} className={i < r.rating ? "opacity-100" : "opacity-20"}>★</span>
//                 ))}
//               </div>
//             </div>

//             <p className="text-[14px] text-gray-600 leading-relaxed font-light">
//               "{r.comment}"
//             </p>
//           </div>
//         ))}
//       </div>
//     )}
//   </div>
// </div>


//       </div>

//       <ReviewModal
//         isOpen={isModalOpen}
//         onClose={() => setIsModalOpen(false)}
//         product={product}
//         reviews={reviews}
//         setReviews={setReviews}
//       />

//       <Footer />
//     </div>
//   );
// }

import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import ReviewModal from "../components/ReviewModal";
import Footer from "../components/Footer";

// --- PROFESSIONAL SKELETON COMPONENT ---
const ProductSkeleton = () => (
  <div className="w-full px-6 lg:px-16 py-10 animate-pulse">
    <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
      {/* Image Skeleton */}
      <div className="w-full md:w-[55%] aspect-[4/5] bg-gray-100 rounded-sm"></div>
      
      {/* Content Skeleton */}
      <div className="w-full md:w-[45%] space-y-8">
        <div className="space-y-3">
          <div className="h-8 bg-gray-200 w-3/4"></div>
          <div className="h-4 bg-gray-100 w-1/4"></div>
        </div>
        <div className="h-10 bg-gray-200 w-1/2"></div>
        <div className="space-y-4">
          <div className="h-12 bg-gray-100 w-full"></div>
          <div className="h-12 bg-gray-100 w-full"></div>
        </div>
        <div className="h-16 bg-black/10 w-full mt-10"></div>
      </div>
    </div>
  </div>
);

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const baseURL = "https://teezy-club-backend.vercel.app";

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const productRes = await axios.get(`${baseURL}/api/products/${id}`);
        setProduct(productRes.data);
        setSelectedSize(productRes.data.sizes?.[0] || "M");

        const reviewsRes = await axios.get(`${baseURL}/api/reviews/${id}`);
        setReviews(reviewsRes.data);
      } catch (error) {
        console.error("Error loading product details:", error);
      } finally {
        // Thoda sa artificial delay for smooth transition (optional)
        setTimeout(() => setLoading(false), 600);
      }
    };

    fetchData();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "unset";
  }, [isModalOpen]);

  if (loading) {
    return (
      <div className="bg-white min-h-screen">
        <ProductSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4 font-medium">Product not found.</p>
        <Link to="/" className="text-black underline text-sm font-bold uppercase tracking-widest">Back to Shop</Link>
      </div>
    );
  }

  const productImage = product.image?.startsWith("http")
    ? product.image
    : `${baseURL}${product.image}`;

  const handleAddToCart = () => {
    addToCart({ ...product, image: productImage }, selectedSize, quantity);
  };

  return (
    <div className="bg-white min-h-screen text-[#000] font-sans antialiased">
      <div className="w-full px-6 lg:px-16 py-10">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-start">
          
          {/* IMAGE SECTION */}
          <div className="w-full md:w-[55%] group">
            <div className="bg-[#fff] border border-gray-100 overflow-hidden shadow-sm relative">
              <img
                src={productImage}
                alt={product.name}
                className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className="w-full md:w-[45%] flex flex-col">
            <h1 className="text-[26px] font-bold uppercase tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="mt-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-[13px] font-semibold underline text-[#333] hover:text-black transition"
              >
                Write a review
              </button>
            </div>

          <div className="mt-6 text-[#888] text-[12px] tracking-tight uppercase">
  {product.sku || product._id}
</div>

            <div className="mt-6 flex items-center gap-4">
              {product.oldPrice && (
                <span className="text-[16px] text-[#888] line-through">
                  Rs.{product.oldPrice.toLocaleString()}
                </span>
              )}
              <span className="text-[22px] font-black text-black">
                Rs.{product.price.toLocaleString()}
              </span>
              {product.sale && (
                <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 tracking-tighter">
                  SALE
                </span>
              )}
            </div>

            <hr className="mt-8 border-gray-200" />

            {/* Color */}
            <div className="mt-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#1a1a1a]">
                  Color: <span className="text-gray-500">{product.color || "Grey"}</span>
                </span>
                <Link to="/size-guide" className="text-[11px] font-bold underline uppercase tracking-widest text-gray-400 hover:text-black transition">
                  Size Chart
                </Link>
              </div>
              <div className="w-[110px] h-[48px] border-2 border-black flex items-center justify-center text-[11px] font-bold uppercase tracking-[0.1em]">
                {product.color || "Grey"}
              </div>
            </div>

            {/* Size selection */}
            <div className="mt-10">
              <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">
                Select Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes?.map((size) => (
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
              <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">
                Quantity
              </span>
              <div className="flex items-center border border-gray-300 w-[170px] h-[56px]">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-14 h-full text-gray-400 text-lg hover:text-black transition-colors"
                >
                  —
                </button>
                <span className="flex-1 text-center text-[14px] font-bold border-x border-gray-100">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-14 h-full text-gray-400 text-lg hover:text-black transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-12">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-[22px] text-[13px] font-bold uppercase tracking-[0.3em] active:scale-[0.98] hover:bg-[#1a1a1a] transition-all shadow-xl shadow-black/5"
              >
                Add to Bag
              </button>
            </div>
          </div>
        </div>

        {/* Product Description */}
        <div className="mt-24 border-t border-gray-200 pt-16">
          <div className="max-w-4xl">
            <h4 className="text-[13px] font-bold uppercase tracking-[0.2em] mb-8 text-black">
              Product Details
            </h4>
            <p className="leading-[2] text-[15px] text-[#555] font-light italic">
              {product.description || "No description available for this luxury piece."}
            </p>
          </div>
        </div>

        {/* --- REVIEWS SECTION --- */}
        <div className="mt-20 border-t border-gray-100 pt-16 pb-20">
          <div className="max-w-4xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <div>
                <h4 className="text-[14px] font-bold uppercase tracking-[0.2em] text-black mb-2">
                  Customer Reviews ({reviews.length})
                </h4>
                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400 text-sm">
                    {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
                  </div>
                  <span className="text-[12px] text-gray-400 font-medium tracking-tight">Verified Community Feedback</span>
                </div>
              </div>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="border-2 border-black text-black px-8 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all active:scale-95"
              >
                Write A Review
              </button>
            </div>

            {reviews.length === 0 ? (
              <div className="py-12 bg-gray-50 rounded-lg border border-dashed border-gray-200 text-center">
                <p className="text-gray-400 text-sm italic">Be the first to share your experience!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {reviews.map((r) => (
                  <div
                    key={r._id}
                    className="bg-white p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold text-xs">
                          {r.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900 leading-none">{r.name}</p>
                          <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter mt-1.5 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Verified Buyer
                          </p>
                        </div>
                      </div>
                      <div className="flex text-amber-400 text-[10px]">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < r.rating ? "opacity-100" : "opacity-20"}>★</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-[14px] text-gray-600 leading-relaxed font-light italic">
                      "{r.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={product}
        reviews={reviews}
        setReviews={setReviews}
      />
      <Footer />
    </div>
  );
}