"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAdmin, isAuthenticated } from "../utils/auth";

export default function ProtectedRoute({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, []);

  return children;
}

export function ProtectedRouteAdmin({ children }) {
  const router = useRouter();

  useEffect(() => {
    if (!isAdmin()) {
      router.push("/");
    }
  }, []);

  return children;
}