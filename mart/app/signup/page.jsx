"use client";
import { useState } from "react";
import API from "../services/api";
import { useRouter } from "next/navigation";

export default function Signup() {
     const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/register", form);
      console.log(res.data);
      router.push("/login");
      alert("Signup Success");
    } catch (err) {
        console.log(err.message)
      console.log(err.response?.data);
      alert("Error");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name"
          onChange={(e)=>setForm({...form,name:e.target.value})} />

        <input placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})} />

        <input type="password" placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})} />

        <button>Signup</button>
      </form>
    </div>
  );
}