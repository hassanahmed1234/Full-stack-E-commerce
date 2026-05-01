"use client";
import ProtectedRoute from "../component/protectedRoutes";

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <h1>Dashboard</h1>
    </ProtectedRoute>
  );
}