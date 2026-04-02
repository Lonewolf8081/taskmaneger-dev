"use client";

import { useTaskContext, User } from "@/app/context/TaskContext";
import styles from "./Team.module.css";

export default function TeamPage() {
  const { users, currentUser } = useTaskContext();

  if (!currentUser || currentUser.role === "EMPLOYEE") {
    return (
      <div className={styles.container}>
        <div className={styles.errorBanner}>
          Access Denied. You do not have permission to view the team directory.
        </div>
      </div>
    );
  }

  const superAdmins = users.filter((u) => u.role === "SUPER_ADMIN");
  const admins = users.filter((u) => u.role === "ADMIN");
  const employees = users.filter((u) => u.role === "EMPLOYEE");

  const renderUserCard = (user: User) => (
    <div key={user.id} className={styles.userCard}>
      <div className={styles.cardHeader}>
        <div className={styles.avatar}>{user.avatar}</div>
        <div className={styles.titleInfo}>
          <h3>{user.name}</h3>
          <p className={styles.designation}>{user.designation}</p>
        </div>
        <div className={styles.badgeWrapper}>
          <span className={`${styles.badge} ${styles[user.role.toLowerCase()]}`}>
            {user.role.replace("_", " ")}
          </span>
        </div>
      </div>
      
      <div className={styles.details}>
        <div className={styles.detailRow}>
          <span className={styles.label}>ID:</span>
          <span>{user.employeeId}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.label}>Department:</span>
          <span>{user.department}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.label}>Email:</span>
          <a href={`mailto:${user.email}`}>{user.email}</a>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.label}>Phone:</span>
          <a href={`tel:${user.phone}`}>{user.phone}</a>
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2>Team Directory</h2>
        <p className={styles.subtext}>
          Complete roster of {users.length} members across all departments.
        </p>
      </header>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Executive Board ({superAdmins.length})</h3>
        <div className={styles.grid}>{superAdmins.map(renderUserCard)}</div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Administrators ({admins.length})</h3>
        <div className={styles.grid}>{admins.map(renderUserCard)}</div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Employees ({employees.length})</h3>
        <div className={styles.grid}>{employees.map(renderUserCard)}</div>
      </section>
    </div>
  );
}
