"use client";
import { useEffect, useState } from "react";
import API from "./services/api";
import ProductCard from "./component/ProductCard";
import Navbar from "./component/Navbar";
import ProtectedRoute from "./component/protectedRoutes";

export default function Home() {
  let [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then(res => setProducts(res.data));
    setProducts(products.reverse())
  }, []);

  return (
   <>
  <ProtectedRoute>
      <div className="px-3">
      <h1>Products</h1>

      {
    
      products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  </ProtectedRoute>
   </>
  );
}