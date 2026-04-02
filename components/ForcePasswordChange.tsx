"use client";

import React, { useState } from "react";
import { useTaskContext } from "@/app/context/TaskContext";
import * as db from "@/app/actions/db";
import styles from "./TaskForm.module.css";
import Button from "./UI/Button";
import Modal from "./UI/Modal";

export default function ForcePasswordChange() {
  const { currentUser, login } = useTaskContext();
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // We only show this if they are logged in AND their password is "1234"
  const isForced = currentUser && currentUser.password === "1234";

  if (!isForced) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass !== confirmPass) {
      setError("Passwords do not match");
      return;
    }
    if (newPass.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    setLoading(true);
    await db.dbUpdatePassword(currentUser.id, newPass);
    // Relogin to update context state since password is removed from some payloads
    await login(currentUser.username, newPass);
    setLoading(false);
  };

  return (
    <Modal isOpen={true} onClose={() => {}} title="Security Requirement">
      <div style={{ marginBottom: "20px" }}>
        <p>Welcome, <strong>{currentUser.name}</strong>!</p>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>
          For security reasons, you must change your default password to continue using TaskMaster.
        </p>
      </div>

      {error && <div style={{ color: "var(--accent-danger)", marginBottom: "16px", padding: "10px", background: "rgba(239, 68, 68, 0.1)", borderRadius: "4px" }}>{error}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="new-pass">New Password</label>
          <input
            id="new-pass"
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="confirm-pass">Confirm Password</label>
          <input
            id="confirm-pass"
            type="password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
            required
          />
        </div>

        <div className={styles.actions} style={{ marginTop: "24px" }}>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? "Updating..." : "Change Password"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
