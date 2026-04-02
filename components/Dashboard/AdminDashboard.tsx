"use client";

import React, { useState } from "react";
import { useTaskContext } from "@/app/context/TaskContext";
import styles from "./Dashboard.module.css";
import TaskCard from "../UI/TaskCard";
import Button from "../UI/Button";
import Modal from "../UI/Modal";
import TaskForm from "../TaskForm";
import BroadcastForm from "../BroadcastForm";
import AddUserForm from "../AddUserForm";

export default function AdminDashboard() {
  const { tasks, currentUser, updateTaskStatus, users } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);

  if (!currentUser) return null;

  const pendingApprovals = tasks.filter((t) => t.status === "PENDING_APPROVAL");
  const runningTasks = tasks.filter((t) => t.status === "IN_PROGRESS" || t.status === "NOT_STARTED");
  const approvedTasks = tasks.filter((t) => t.status === "APPROVED");
  const rejectedTasks = tasks.filter((t) => t.status === "REJECTED");

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.greeting}>
            {currentUser.role === "SUPER_ADMIN" ? "Executive Portal" : "Admin Portal"}
          </h2>
          <p className={styles.subtext}>Manage your team and operations.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Button variant="secondary" onClick={() => setIsBroadcastOpen(true)}>
            📢 Broadcast Announce
          </Button>
          <Button variant="secondary" onClick={() => setIsUserModalOpen(true)}>
            + Add User
          </Button>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            + Assign Work
          </Button>
        </div>
      </header>

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <h3>Total Team Members</h3>
          <p className={styles.metricValue}>{users.filter((u) => u.role === "EMPLOYEE").length}</p>
        </div>
        <div className={styles.metricCard}>
          <h3>Requires Approval</h3>
          <p className={`${styles.metricValue} ${styles.textWarning}`} style={{ color: "var(--accent-warning)" }}>
            {pendingApprovals.length}
          </p>
        </div>
        <div className={styles.metricCard}>
          <h3>In Progress</h3>
          <p className={`${styles.metricValue} ${styles.textPrimary}`}>{runningTasks.length}</p>
        </div>
        <div className={styles.metricCard}>
          <h3>Approved (All Time)</h3>
          <p className={`${styles.metricValue} ${styles.textSuccess}`}>{approvedTasks.length}</p>
        </div>
      </div>

      {pendingApprovals.length > 0 && (
        <>
          <div className={styles.sectionHeader}>
            <h3 style={{ color: "var(--accent-warning)" }}>Action Required: Approval Queue</h3>
          </div>
          
          <div className={styles.taskGrid}>
            {pendingApprovals.map((task) => (
              <TaskCard 
                key={`pending-${task.id}`} 
                task={task} 
                showActions={true}
                onApprove={(id) => updateTaskStatus(id, "APPROVED")}
                onReject={(id) => updateTaskStatus(id, "REJECTED")}
              />
            ))}
          </div>
        </>
      )}

      <div className={styles.sectionHeader}>
        <h3>Recent Team Tasks</h3>
      </div>
      
      <div className={styles.taskGrid}>
        {tasks.filter((t) => t.status !== "PENDING_APPROVAL").length === 0 ? (
          <div className={styles.emptyState}>No other tasks in the system.</div>
        ) : (
          tasks
            .filter((t) => t.status !== "PENDING_APPROVAL")
            .slice(0, 10) // Show last 10 tasks
            .map((task) => (
              <TaskCard key={task.id} task={task} />
          ))
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Assign Work to Employee"
      >
        <TaskForm onSuccess={() => setIsModalOpen(false)} isAdminAssigning={true} />
      </Modal>

      <Modal 
        isOpen={isBroadcastOpen} 
        onClose={() => setIsBroadcastOpen(false)} 
        title="Send Global Announcement"
      >
        <BroadcastForm onSuccess={() => setIsBroadcastOpen(false)} />
      </Modal>

      <Modal 
        isOpen={isUserModalOpen} 
        onClose={() => setIsUserModalOpen(false)} 
        title="Create New User"
      >
        <AddUserForm onSuccess={() => setIsUserModalOpen(false)} />
      </Modal>
    </div>
  );
}
