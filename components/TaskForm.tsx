"use client";

import React, { useState } from "react";
import Button from "./UI/Button";
import styles from "./TaskForm.module.css";
import { useTaskContext } from "@/app/context/TaskContext";

interface TaskFormProps {
  onSuccess: () => void;
  isAdminAssigning?: boolean;
}

export default function TaskForm({ onSuccess, isAdminAssigning = false }: TaskFormProps) {
  const { users, currentUser, addTask } = useTaskContext();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assigneeId, setAssigneeId] = useState(currentUser?.id || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !assigneeId || !currentUser) return;

    addTask({
      title,
      description,
      assigneeId,
      dueDate: dueDate ? new Date(dueDate) : null,
      createdById: currentUser.id,
    }, isAdminAssigning ? "NOT_STARTED" : "NOT_STARTED");

    onSuccess();
  };

  const availableAssignees = users.filter((u) => {
    if (currentUser?.role === "SUPER_ADMIN") return u.role === "ADMIN";
    if (currentUser?.role === "ADMIN") return u.role === "EMPLOYEE";
    return false; // Employees can't assign
  });

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Design Homepage UI"
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detailed description of what needs to be done..."
          rows={4}
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="dueDate">Due Date (Optional)</label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      {isAdminAssigning && (
        <div className={styles.inputGroup}>
          <label htmlFor="assignee">Assign To</label>
          <select
            id="assignee"
            value={assigneeId}
            onChange={(e) => setAssigneeId(e.target.value)}
            required
            className={styles.select}
          >
            <option value="" disabled>Select an assignee</option>
            {availableAssignees.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.designation})
              </option>
            ))}
          </select>
        </div>
      )}

      <div className={styles.actions}>
        <Button type="submit" variant="primary" size="lg">
          {isAdminAssigning ? "Assign Task" : "Log Task"}
        </Button>
      </div>
    </form>
  );
}
