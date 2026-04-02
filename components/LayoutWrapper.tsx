"use client";

import { useTaskContext } from "@/app/context/TaskContext";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Login from "./Login";
import ForcePasswordChange from "./ForcePasswordChange";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { currentUser } = useTaskContext();

  if (!currentUser) return <Login />;

  return (
    <div className="app-container">
      <ForcePasswordChange />
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
