import { useState } from "react";
import { Task, FullTask, TaskStatus, useTaskContext } from "@/app/context/TaskContext";
import Badge from "./Badge";
import Button from "./Button";
import Modal from "./Modal";
import LogHoursForm from "../LogHoursForm";
import styles from "./TaskCard.module.css";

interface TaskCardProps {
  task: FullTask;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  showActions?: boolean;
}

export default function TaskCard({ task, onApprove, onReject, showActions = false }: TaskCardProps) {
  const { users, currentUser, updateTaskStatus } = useTaskContext();
  const [isLogHoursOpen, setIsLogHoursOpen] = useState(false);

  const assignee = users.find((u) => u.id === task.assigneeId);
  const totalHours = task.timeLogs?.reduce((acc, log) => acc + log.hours, 0) || 0;

  const isAssignee = currentUser?.id === task.assigneeId;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{task.title}</h3>
        <Badge status={task.status as TaskStatus} />
      </div>
      
      <p className={styles.description}>{task.description}</p>
      
      <div className={styles.meta}>
        <div className={styles.userRef}>
          <span className={styles.metaLabel}>Assignee:</span>
          <div className={styles.avatarLabel}>
            <span className={styles.avatarSmall}>{assignee?.avatar}</span>
            <span>{assignee?.name}</span>
          </div>
        </div>
        
        <div className={styles.detailsGroup}>
          <div className={styles.dateInfo}>
            {task.dueDate && (
              <span className={`${styles.dueDate} ${new Date(task.dueDate) < new Date() && task.status !== 'APPROVED' ? styles.overdue : ''}`}>
                📅 Due: {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
            )}
            <span className={styles.date}>
              Created: {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
          </div>
          
          {totalHours > 0 && (
            <div className={styles.timeLogged}>
              ⏱ {totalHours} hr{totalHours !== 1 ? 's' : ''} logged
            </div>
          )}
        </div>
      </div>

      {showActions && task.status === "PENDING_APPROVAL" && (
        <div className={styles.actions}>
          <Button variant="success" size="sm" onClick={() => onApprove?.(task.id)}>
            Approve
          </Button>
          <Button variant="danger" size="sm" onClick={() => onReject?.(task.id)}>
            Reject
          </Button>
        </div>
      )}

      {/* Employee flow triggers directly within the card */}
      {isAssignee && task.status === "NOT_STARTED" && (
        <div className={styles.actions}>
          <Button variant="primary" size="sm" onClick={() => updateTaskStatus(task.id, "IN_PROGRESS")}>
            ▶ Start Task
          </Button>
        </div>
      )}

      {isAssignee && task.status === "IN_PROGRESS" && (
        <div className={styles.actions}>
          <Button variant="secondary" size="sm" onClick={() => setIsLogHoursOpen(true)}>
            ⏱ Log Hours
          </Button>
          <Button variant="outline" size="sm" onClick={() => updateTaskStatus(task.id, "PENDING_APPROVAL")}>
            ✅ Submit for Approval
          </Button>
        </div>
      )}

      <Modal isOpen={isLogHoursOpen} onClose={() => setIsLogHoursOpen(false)} title="Log Hours Spent">
        <LogHoursForm taskId={task.id} onSuccess={() => setIsLogHoursOpen(false)} />
      </Modal>
    </div>
  );
}
