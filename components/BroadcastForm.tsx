import React, { useState } from "react";
import Button from "./UI/Button";
import styles from "./TaskForm.module.css";
import { useTaskContext } from "@/app/context/TaskContext";

interface BroadcastFormProps {
  onSuccess: () => void;
}

export default function BroadcastForm({ onSuccess }: BroadcastFormProps) {
  const { sendBroadcast } = useTaskContext();
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    sendBroadcast(message);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputGroup}>
        <label htmlFor="broadcast-message">Announcement Message</label>
        <textarea
          id="broadcast-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type the global announcement you wish to send to all employees..."
          rows={5}
          required
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary">
          Send Broadcast 📢
        </Button>
      </div>
    </form>
  );
}
