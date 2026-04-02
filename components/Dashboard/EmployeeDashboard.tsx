"use client";

import React, { useState } from "react";
import { useTaskContext } from "@/app/context/TaskContext";
import styles from "./Dashboard.module.css";
import TaskCard from "../UI/TaskCard";
import Button from "../UI/Button";
import Modal from "../UI/Modal";
import TaskForm from "../TaskForm";

export default function EmployeeDashboard() {
  const { tasks, currentUser, updateTaskStatus, broadcasts, users } = useTaskContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!currentUser) return null;

  // Get most recent broadcast
  const latestBroadcast = broadcasts[0];
  const adminAuthor = latestBroadcast ? users.find(u => u.id === latestBroadcast.authorId) : null;

  const myTasks = tasks.filter((t) => t.assigneeId === currentUser.id);
  const runningTasks = myTasks.filter((t) => t.status === "IN_PROGRESS" || t.status === "NOT_STARTED");
  const completedTasks = myTasks.filter((t) => t.status === "APPROVED");
  const rejectedTasks = myTasks.filter((t) => t.status === "REJECTED");
  const pendingTasks = myTasks.filter((t) => t.status === "PENDING_APPROVAL");

  const totalTasks = myTasks.length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.greeting}>Welcome, {currentUser.name}!</h2>
          <p className={styles.subtext}>Here is your summary for today.</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          + Log New Task
        </Button>
      </header>

      {latestBroadcast && (
        <div className={styles.announcementBanner}>
          <div className={styles.announcementHeader}>
            <span>📢 New Announcement from {adminAuthor?.name || 'Admin'}</span>
            <span style={{ color: 'var(--text-muted)' }}>
              {new Date(latestBroadcast.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className={styles.announcementBody}>
            {latestBroadcast.message}
          </div>
        </div>
      )}

      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <h3>Total Tasks</h3>
          <p className={styles.metricValue}>{totalTasks}</p>
        </div>
        <div className={styles.metricCard}>
          <h3>In Progress</h3>
          <p className={`${styles.metricValue} ${styles.textPrimary}`}>{runningTasks.length + pendingTasks.length}</p>
        </div>
        <div className={styles.metricCard}>
          <h3>Approved</h3>
          <p className={`${styles.metricValue} ${styles.textSuccess}`}>{completedTasks.length}</p>
        </div>
        <div className={styles.metricCard}>
          <h3>Rejected</h3>
          <p className={`${styles.metricValue} ${styles.textDanger}`}>{rejectedTasks.length}</p>
        </div>
      </div>

      <div className={styles.sectionHeader}>
        <h3>Recent Tasks</h3>
      </div>
      
      <div className={styles.taskGrid}>
        {myTasks.length === 0 ? (
          <div className={styles.emptyState}>No tasks assigned to you yet.</div>
        ) : (
          myTasks.map((task) => (
            <div key={task.id} className={styles.taskWrapper}>
              <TaskCard task={task} />
              
              {/* Employee Actions now handled mostly in TaskCard, but left for context if needed */}
              {task.status === "IN_PROGRESS" && task.assigneeId === currentUser.id && (
                <div className={styles.employeeActions}>
                  {/* Actions moved to TaskCard for proper Time tracking UI */}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Log Daily Task"
      >
        <TaskForm onSuccess={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
}
