import React, { useState } from "react";
import Button from "./UI/Button";
import styles from "./TaskForm.module.css";
import { useTaskContext } from "@/app/context/TaskContext";

interface LogHoursFormProps {
  taskId: string;
  onSuccess: () => void;
}

export default function LogHoursForm({ taskId, onSuccess }: LogHoursFormProps) {
  const { addTimeLog } = useTaskContext();
  const [hours, setHours] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hours || isNaN(Number(hours)) || !date) return;

    addTimeLog(taskId, {
      date: new Date(date),
      hours: Number(hours),
      description,
    });

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form} style={{ minWidth: "350px" }}>
      <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "12px" }}>
        Enter the number of hours you spent on this task today.
      </p>
      <div className={styles.inputGroup}>
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="hours">Hours Worked</label>
        <input
          id="hours"
          type="number"
          step="0.1"
          min="0.1"
          max="24"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          placeholder="e.g. 2.5"
          required
          autoFocus
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="log-desc">Notes (Optional)</label>
        <textarea
          id="log-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What did you work on during these hours?"
          rows={3}
        />
      </div>

      <div className={styles.actions}>
        <Button type="submit" variant="primary">
          Log Hours
        </Button>
      </div>
    </form>
  );
}
