"use client";

import { useTaskContext } from "@/app/context/TaskContext";
import TaskCard from "@/components/UI/TaskCard";

export default function ApprovalsPage() {
  const { tasks, currentUser, updateTaskStatus } = useTaskContext();

  if (!currentUser || currentUser.role !== "ADMIN") {
    return <div style={{ color: 'var(--text-primary)' }}>Access Denied. Admins only.</div>;
  }

  const pendingApprovals = tasks.filter((t) => t.status === "PENDING_APPROVAL");

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', color: 'var(--text-primary)', marginBottom: '8px' }}>Task Approvals</h2>
        <p style={{ color: 'var(--text-muted)' }}>Review work submitted by employees.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {pendingApprovals.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center', backgroundColor: 'var(--bg-hover)', borderRadius: 'var(--border-radius-lg)', border: '1px dashed var(--border-color)', color: 'var(--text-muted)' }}>
            No pending approvals.
          </div>
        ) : (
          pendingApprovals.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              showActions={true}
              onApprove={(id) => updateTaskStatus(id, "APPROVED")}
              onReject={(id) => updateTaskStatus(id, "REJECTED")}
            />
          ))
        )}
      </div>
    </div>
  );
}
