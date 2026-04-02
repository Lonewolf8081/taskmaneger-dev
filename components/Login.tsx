"use client";

import React, { useState } from "react";
import { useTaskContext } from "@/app/context/TaskContext";
import styles from "./Login.module.css";
import Button from "./UI/Button";

export default function Login() {
  const { login } = useTaskContext();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;

    const success = await login(username, password);
    if (!success) {
      setError("Invalid credentials. Try admin or employee1 with pass 1234");
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⚡</div>
          <h2>TaskMaster Login</h2>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin, employee1, employee2"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="1234"
              required
            />
          </div>

          <Button type="submit" variant="primary" size="lg" className={styles.submitBtn}>
            Sign In
          </Button>
        </form>
        
        <p className={styles.hint}>
          <strong>Hint:</strong> Default password is 1234. Usernames: admin, employee1, employee2
        </p>
      </div>
    </div>
  );
}
