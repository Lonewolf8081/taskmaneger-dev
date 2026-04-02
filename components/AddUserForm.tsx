"use client";

import React, { useState } from "react";
import Button from "./UI/Button";
import styles from "./TaskForm.module.css";
import { useTaskContext } from "@/app/context/TaskContext";

interface AddUserFormProps {
  onSuccess: () => void;
}

export default function AddUserForm({ onSuccess }: AddUserFormProps) {
  const { addUser } = useTaskContext();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("EMPLOYEE");
  const [employeeId, setEmployeeId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !username || !email || !employeeId) return;

    await addUser({ name, username, email, role, employeeId });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="user-name">Full Name</label>
        <input
          id="user-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Monkey D. Luffy"
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="user-username">Username</label>
        <input
          id="user-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="luffy"
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.inputGroup}>
          <label htmlFor="user-email">Email</label>
          <input
            id="user-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="luffy@taskmaster.app"
            required
          />
        </div>
        <div className={styles.inputGroup}>
          <label htmlFor="user-empid">Employee ID</label>
          <input
            id="user-empid"
            type="text"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            placeholder="ENG-109"
            required
          />
        </div>
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="user-role">Role</label>
        <select
          id="user-role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="EMPLOYEE">Employee</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>
      
      <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "16px" }}>
        Note: The default password for new users will be <strong>1234</strong>. They will be forced to change it upon first login.
      </p>

      <div className={styles.actions}>
        <Button type="submit" variant="primary">
          Create User
        </Button>
      </div>
    </form>
  );
}
