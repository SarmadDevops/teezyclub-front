import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

export default function Shopcomponent() {
  const [products, setProducts] = useState([]);
  const [maxPrice, setMaxPrice] = useState(6000);

  // const fetchProducts = async () => {
  //   try {
  //     const { data } = await axios.get("http://localhost:5000/api/products");
  //     // ✅ Fix image URLs for all products
  //     const fixedProducts = data.map(p => ({
  //       ...p,
  //       image: p.image || p.imageUrl
  //     }));
  //     setProducts(fixedProducts);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };
const fetchProducts = async () => {
  try {
    const { data } = await axios.get("https://teezy-club-backend.vercel.app/api/products");
    const fixedProducts = data.map(p => ({
      ...p,
      image: p.image || p.imageUrl,
      discount: p.discount || null  // 🔥 make sure discount exists
    }));
    setProducts(fixedProducts);
  } catch (error) {
    console.error(error);
  }
};
  useEffect(() => {
    fetchProducts();
    const interval = setInterval(fetchProducts, 5000); // optional polling
    return () => clearInterval(interval);
  }, []);

  const filteredProducts = products.filter(p => p.price <= maxPrice);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8">Shop Tracksuits</h2>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-12 text-lg">No tracksuits found in this price range.</p>
        ) : (
         <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
  {filteredProducts.map((product) => (
    <ProductCard key={product._id} product={product} />
  ))}
</div>
        )}
      </div>
    </div>
  );
}