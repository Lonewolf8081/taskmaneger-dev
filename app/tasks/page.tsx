"use client";

import { useTaskContext } from "@/app/context/TaskContext";
import TaskCard from "@/components/UI/TaskCard";

export default function MyTasksPage() {
  const { tasks, currentUser, updateTaskStatus } = useTaskContext();

  if (!currentUser) return null;

  const myTasks = tasks.filter((t) => t.assigneeId === currentUser.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: '28px', color: 'var(--text-primary)', marginBottom: '8px' }}>My Tasks</h2>
        <p style={{ color: 'var(--text-muted)' }}>All tasks currently assigned to you.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
        {myTasks.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center', backgroundColor: 'var(--bg-hover)', borderRadius: 'var(--border-radius-lg)', border: '1px dashed var(--border-color)', color: 'var(--text-muted)' }}>
            No tasks found.
          </div>
        ) : (
          myTasks.map((task) => (
            <div key={task.id} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <TaskCard task={task} />
              {/* Note: Actions moved inside TaskCard entirely */}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
