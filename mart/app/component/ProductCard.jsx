"use client";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
  <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-4">

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-xl mb-3"
      />

      {/* Product Name */}
      <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
        {product.name}
      </h3>

      {/* Price */}
      <p className="text-blue-600 font-bold text-lg mt-1">
        Rs {product.price}
      </p>

      {/* Button */}
      <button
        onClick={() => addToCart(product)}
        className="mt-3 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl transition"
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}