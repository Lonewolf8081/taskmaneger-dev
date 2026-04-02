"use client";

import React, { useState, useEffect } from "react";
import { useTaskContext } from "@/app/context/TaskContext";
import * as db from "@/app/actions/db";
import styles from "./TaskForm.module.css";
import Button from "./UI/Button";
import Modal from "./UI/Modal";

export default function ForcePasswordChange() {
  const { currentUser } = useTaskContext();
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [needsChange, setNeedsChange] = useState(false);

  // Check on mount / user change whether the password change is required
  useEffect(() => {
    if (!currentUser) {
      setNeedsChange(false);
      setDismissed(false);
      return;
    }
    // Check if user has already changed their password (tracked in localStorage)
    const changedKey = `tm_pwchanged_${currentUser.id}`;
    const hasChanged = localStorage.getItem(changedKey) === "true";
    
    // Show modal if password is still the default AND not already changed this session
    const isDefault = currentUser.password === "1234";
    setNeedsChange(isDefault && !hasChanged);
    setDismissed(false);
    setSuccess(false);
    setNewPass("");
    setConfirmPass("");
    setError("");
  }, [currentUser?.id]);

  if (!currentUser || !needsChange || dismissed) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPass.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
    if (newPass === "1234") {
      setError("New password cannot be the same as the default password");
      return;
    }
    if (newPass !== confirmPass) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await db.dbUpdatePassword(currentUser.id, newPass);
      // Mark as changed in localStorage so modal doesn't reappear
      localStorage.setItem(`tm_pwchanged_${currentUser.id}`, "true");
      setSuccess(true);
      // Dismiss modal after short delay
      setTimeout(() => {
        setNeedsChange(false);
      }, 1500);
    } catch (err) {
      setError("Failed to update password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={true} onClose={() => {}} title="Security Requirement">
      <div style={{ marginBottom: "16px" }}>
        <p>Welcome, <strong>{currentUser.name}</strong>!</p>
        <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>
          For security reasons, you must change your default password before continuing.
        </p>
      </div>

      {success && (
        <div style={{
          background: "rgba(34, 197, 94, 0.15)",
          border: "1px solid rgba(34, 197, 94, 0.4)",
          borderRadius: "8px",
          padding: "12px 16px",
          marginBottom: "16px",
          color: "#22c55e",
          fontWeight: 600,
        }}>
          ✅ Password changed successfully! Redirecting...
        </div>
      )}

      {error && (
        <div style={{
          background: "rgba(239, 68, 68, 0.1)",
          border: "1px solid rgba(239, 68, 68, 0.4)",
          borderRadius: "8px",
          padding: "12px 16px",
          marginBottom: "16px",
          color: "var(--accent-danger)",
        }}>
          {error}
        </div>
      )}

      {!success && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="new-pass">New Password</label>
            <input
              id="new-pass"
              type="password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              placeholder="Minimum 4 characters"
              required
              autoFocus
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="confirm-pass">Confirm Password</label>
            <input
              id="confirm-pass"
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Repeat your new password"
              required
            />
          </div>

          <div className={styles.actions} style={{ marginTop: "24px", justifyContent: "flex-end" }}>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "Updating..." : "Change Password"}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
