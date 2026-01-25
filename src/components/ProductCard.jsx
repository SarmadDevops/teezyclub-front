import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-200 flex flex-col">
      {/* Image */}
      <div className="aspect-[4/5] bg-gray-50 flex items-center justify-center p-2">
        <img
          src={product.image}
          alt={product.name}
          className="max-w-full max-h-full object-contain"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x500?text=Product";
          }}
        />
      </div>

      {/* Details */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-medium text-base text-gray-900 line-clamp-2 min-h-[2.4rem]">
          {product.name}
        </h3>

        {product.rating && (
          <div className="flex items-center mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={`h-3.5 w-3.5 ${i < product.rating ? "text-amber-500" : "text-gray-300"}`}
              />
            ))}
            {product.ratingCount && (
              <span className="text-gray-500 text-xs ml-1.5">({product.ratingCount})</span>
            )}
          </div>
        )}

        <div className="mt-2 flex items-baseline gap-2">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              Rs. {product.oldPrice.toLocaleString()}
            </span>
          )}
          <span className="text-lg font-bold text-gray-900">
            Rs. {product.price.toLocaleString()}
          </span>
        </div>

        {/* Sahi dynamic Link */}
        <Link to={`/product/${product.id}`} className="mt-4">
          <button className="bg-purple-800 text-white py-2 rounded-lg font-medium text-sm transition-colors hover:bg-purple-900 w-full">
            Order Now
          </button>
        </Link>
      </div>
    </div>
  );
}