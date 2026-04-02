// Shared type definitions for the Task Manager app
// Re-export Prisma types for use in client and server components

import type { User, Task, TimeLog, BroadcastMessage } from "@/app/generated/prisma/client";

export type { User, Task, TimeLog, BroadcastMessage };

export type FullTask = Task & { timeLogs: TimeLog[] };

export type TaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "PENDING_APPROVAL" | "APPROVED" | "REJECTED";

export type Role = "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE";
