"use client";

import { useTaskContext } from "@/app/context/TaskContext";
import AdminDashboard from "@/components/Dashboard/AdminDashboard";
import EmployeeDashboard from "@/components/Dashboard/EmployeeDashboard";
import { useEffect, useState } from "react";

export default function Home() {
  const { currentUser } = useTaskContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !currentUser) {
    return <div className="loading-state">Loading dashboard...</div>;
  }

  return (
    <div className="home-wrapper">
      {(currentUser.role === "SUPER_ADMIN" || currentUser.role === "ADMIN") ? <AdminDashboard /> : <EmployeeDashboard />}
    </div>
  );
}
