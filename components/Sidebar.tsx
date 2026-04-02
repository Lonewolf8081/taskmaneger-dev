"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTaskContext } from "@/app/context/TaskContext";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser } = useTaskContext();

  const navItems = [
    { name: "Dashboard", path: "/", icon: "📊" },
    { name: "My Tasks", path: "/tasks", icon: "✅" },
  ];

  if (currentUser?.role === "ADMIN") {
    navItems.push({ name: "Team Overview", path: "/admin/team", icon: "👥" });
    navItems.push({ name: "Approvals", path: "/admin/approvals", icon: "⏳" });
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>⚡</div>
        <h2>TaskMaster</h2>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              <span className={styles.name}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className={styles.footer}>
        <div className={styles.user}>
          <div className={styles.avatar}>{currentUser?.avatar}</div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{currentUser?.name}</p>
            <p className={styles.userRole}>{currentUser?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
