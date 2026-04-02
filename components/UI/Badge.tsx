import { TaskStatus } from "@/app/context/TaskContext";
import styles from "./Badge.module.css";

export default function Badge({ status }: { status: TaskStatus }) {
  const getBadgeClass = () => {
    switch (status) {
      case "NOT_STARTED":
        return styles.notStarted;
      case "IN_PROGRESS":
        return styles.running;
      case "PENDING_APPROVAL":
        return styles.pending;
      case "APPROVED":
        return styles.approved;
      case "REJECTED":
        return styles.rejected;
      default:
        return "";
    }
  };

  const getLabel = () => {
    switch (status) {
      case "NOT_STARTED":
        return "Not Started";
      case "IN_PROGRESS":
        return "In Progress";
      case "PENDING_APPROVAL":
        return "Pending";
      default:
        return status.charAt(0) + status.slice(1).toLowerCase();
    }
  };

  return <span className={`${styles.badge} ${getBadgeClass()}`}>{getLabel()}</span>;
}
