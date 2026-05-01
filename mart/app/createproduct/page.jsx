"use client";
import { useState } from "react";
import API from "@/app/services/api";
import { useRouter } from "next/navigation";
import { ProtectedRouteAdmin } from "../component/protectedRoutes";

export default function CreateProduct() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/products", form);
      alert("Product Created ✅");
      router.push("/");
    } catch (err) {
      console.log(err.response?.data);
      alert("Error creating product ❌");
    }
  };

  return (
   <ProtectedRouteAdmin>
     <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form 
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-96"
      >
        <h2 className="text-xl font-bold mb-4">Create Product</h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Product Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}
        />

        <input
          className="w-full border p-2 mb-3"
          placeholder="Price"
          type="number"
          onChange={(e)=>setForm({...form,price:e.target.value})}
        />

        <textarea
          className="w-full border p-2 mb-3"
          placeholder="Description"
          onChange={(e)=>setForm({...form,description:e.target.value})}
        />

        <input
          className="w-full border p-2 mb-3"
          placeholder="Image URL"
          onChange={(e)=>setForm({...form,image:e.target.value})}
        />

        <button
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          Create Product
        </button>
      </form>
    </div>
   </ProtectedRouteAdmin>
  );
}