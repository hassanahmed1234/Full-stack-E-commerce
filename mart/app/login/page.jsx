"use client";
import { useState } from "react";
import API from "../services/api";
import { useRouter } from "next/navigation";

export default function Login() {
     const router = useRouter();
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await API.post("/auth/login", form);

            // 🔐 Token save
            localStorage.setItem("token", res.data.token);
            router.push("/");

            alert("Login Success");
        } catch (err) {
            console.log(err.response?.data);
            alert("Login Failed");
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <input placeholder="Email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })} />

                <input type="password" placeholder="Password"
                    onChange={(e) => setForm({ ...form, password: e.target.value })} />

                <button>Login</button>
            </form>
        </div>
    );
}