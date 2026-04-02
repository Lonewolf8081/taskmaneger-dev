"use client";

import { useTaskContext } from "@/app/context/TaskContext";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

export default function Header() {
  const { currentUser, logout, hasUnreadNotifications } = useTaskContext();
  const pathname = usePathname();

  const getPageTitle = () => {
    switch (pathname) {
      case "/":
        return "Dashboard";
      case "/tasks":
        return "My Tasks";
      case "/admin/team":
        return "Team Overview";
      case "/admin/approvals":
        return "Task Approvals";
      default:
        return "TaskMaster";
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.pageTitle}>{getPageTitle()}</h1>
        <p className={styles.greeting}>
          Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {currentUser?.name.split(' ')[0]}! 👋
        </p>
      </div>

      <div className={styles.right}>
        <div className={styles.notification}>
          <span className={styles.bellIcon}>🔔</span>
          {currentUser && hasUnreadNotifications(currentUser.id) && (
            <span className={styles.badgeIndicator} />
          )}
        </div>

        <button onClick={logout} className={`${styles.logoutBtn}`}>
          Log out
        </button>
      </div>
    </header>
  );
}
