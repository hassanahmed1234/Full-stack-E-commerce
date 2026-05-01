"use client";
import ProtectedRoute from "../component/protectedRoutes";
import { useCart } from "../context/CartContext";
import API from "../services/api";

export default function Checkout() {
  const { cart } = useCart();

  const handleCheckout = async () => {
    await API.post("/orders", { items: cart });
    alert("Order placed!");
  };

  return (
   <ProtectedRoute>
   <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">💳 Checkout</h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* 🧾 Billing Form */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Billing Details</h2>

          <input
            className="w-full border p-2 mb-3 rounded-lg"
            placeholder="Full Name"
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            className="w-full border p-2 mb-3 rounded-lg"
            placeholder="Address"
            onChange={(e)=>setForm({...form,address:e.target.value})}
          />

          <input
            className="w-full border p-2 mb-3 rounded-lg"
            placeholder="Phone"
            onChange={(e)=>setForm({...form,phone:e.target.value})}
          />

          <button
            onClick={handleCheckout}
            className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition mt-3"
          >
            Place Order ✅
          </button>
        </div>

        {/* 💳 Order Summary */}
        <div className="bg-white p-6 rounded-xl shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          {cart.map((item) => (
            <div key={item._id} className="flex justify-between mb-2">
              <span className="text-gray-700">{item.name}</span>
              <span className="font-semibold">Rs {item.price}</span>
            </div>
          ))}

        </div>

      </div>
    </div>
   </ProtectedRoute>
  );
}