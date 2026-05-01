"use client";
import Link from "next/link";
import ProtectedRoute from "../component/protectedRoutes";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {/* 🧾 Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition"
              >
                {/* Image */}
                <img
                  src={item.image}
                  className="w-20 h-20 object-cover rounded-lg mr-4"
                />

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">
                    {item.name}
                  </h3>
                  <p className="text-blue-600 font-bold">
                    Rs {item.price}
                  </p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ✖
                </button>
              </div>
            ))}
          </div>

          {/* 💳 Summary Box */}
          <div className="bg-white p-6 rounded-xl shadow-md h-fit">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between mb-4 font-bold text-lg">
              <span>Total</span>
              <span>Rs {total}</span>
            </div>

            <Link href="/checkout">
              <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition">
                Proceed to Checkout →
              </button>
            </Link>
          </div>

        </div>
      )}
    </div>
    </ProtectedRoute>
  );
}