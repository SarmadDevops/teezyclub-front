import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

export default function Shopcomponent() {
  const [products, setProducts] = useState([]);
  const [maxPrice, setMaxPrice] = useState(6000);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(p => p.price <= maxPrice);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 md:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8">Shop Tracksuits</h2>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-12 text-lg">No tracksuits found in this price range.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {filteredProducts.map(item => <ProductCard key={item._id} product={item} />)}
          </div>
        )}
      </div>
    </div>
  );
}