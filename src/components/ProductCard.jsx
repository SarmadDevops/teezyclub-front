import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const imageSrc = product.image || product.imageUrl || "https://via.placeholder.com/400x500";

  return (
    <div className="group bg-white rounded-xl border border-gray-100 flex flex-col hover:shadow-lg transition-all duration-300 overflow-hidden h-full">
      
      {/* Image Section - Aspect ratio responsive rakha hai */}
      <div className="relative aspect-square bg-gray-50 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
        <img
          src={imageSrc.startsWith("http") ? imageSrc : `https://teezy-club-backend.vercel.app/${imageSrc}`}
          alt={product.name || product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
        
       
      </div>

      {/* Details Section */}
      <div className="p-2 sm:p-4 flex flex-col flex-1">
        {/* Title - Mobile par chota aur desktop par normal */}
        <h3 className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base line-clamp-1">
          {product.name || product.title}
        </h3>

        {/* Rating & Color - Mobile par hide ya compact kar saktay hain */}
        <div className="flex items-center justify-between mt-1 sm:mt-2">
          {product.rating && (
            <div className="flex items-center gap-0.5 sm:gap-1">
              <FaStar className="text-amber-400 text-[10px] sm:text-xs" />
              <span className="text-[10px] sm:text-xs font-bold text-gray-600">{product.rating}</span>
            </div>
          )}
          
          {product.color && (
            <div className="hidden xs:flex items-center gap-1">
               <span 
                className="w-2.5 h-2.5 sm:w-3 h-3 rounded-full border border-gray-300" 
                style={{ backgroundColor: product.color }}
              ></span>
              <span className="text-[9px] sm:text-[10px] text-gray-500 uppercase truncate max-w-[40px]">{product.color}</span>
            </div>
          )}
        </div>

        {/* Price Section - Responsive spacing */}
        {/* <div className="mt-2 sm:mt-3 flex flex-wrap items-center gap-1 sm:gap-2">
          <span className="text-sm sm:text-lg font-bold text-purple-900">
            Rs.{product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-[10px] sm:text-xs text-gray-400 line-through">
              Rs.{product.oldPrice.toLocaleString()}
            </span>
          )}
        </div> */}
<div className="mt-2 sm:mt-3 flex flex-wrap items-center gap-1 sm:gap-2">
  <span className="text-sm sm:text-lg font-bold text-purple-900">
    Rs.{product.price.toLocaleString()}
  </span>
  {product.oldPrice && (
    <span className="text-[10px] sm:text-xs text-gray-400 line-through">
      Rs.{product.oldPrice.toLocaleString()}
    </span>
  )}
  {product.discount && (   // 🔥 show discount only if exists
    <span className="ml-2 text-xs sm:text-sm text-red-600 font-bold">
      {product.discount}
    </span>
  )}
</div>
        {/* Action Button - Touch friendly for mobile */}
        <Link to={`/product/${product._id}`} className="mt-auto pt-3">
          <button className="w-full bg-gray-900 text-white py-1.5 sm:py-2 rounded-lg text-[10px] sm:text-sm font-medium hover:bg-purple-800 transition-colors active:scale-95">
            Order Now
          </button>
        </Link>
      </div>
    </div>
  );
}