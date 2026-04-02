"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import * as db from "@/app/actions/db";
import type { User, Task, TimeLog, BroadcastMessage, FullTask, TaskStatus } from "@/app/types";

export type { User, Task, TimeLog, BroadcastMessage, FullTask, TaskStatus };
export type Role = "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE";

export type TaskContextType = {
  currentUser: User | null;
  users: User[];
  tasks: FullTask[];
  broadcasts: BroadcastMessage[];
  login: (username: string, pass: string) => Promise<boolean>;
  logout: () => void;
  addTask: (task: Omit<FullTask, "id" | "createdAt" | "status" | "timeLogs">, initialStatus?: TaskStatus) => Promise<void>;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  addTimeLog: (taskId: string, log: Omit<TimeLog, "id" | "taskId">) => Promise<void>;
  hasUnreadNotifications: (userId: string) => boolean;
  sendBroadcast: (message: string) => Promise<void>;
  addUser: (data: any) => Promise<void>;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<FullTask[]>([]);
  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    db.getInitialData().then((data) => {
      setUsers(data.users as User[]);
      setTasks(data.tasks as FullTask[]);
      setBroadcasts(data.broadcasts as BroadcastMessage[]);

      const savedId = localStorage.getItem("tm_currentUserId");
      if (savedId) {
        const found = data.users.find((u) => u.id === savedId) as User | undefined;
        if (found) setCurrentUser(found);
      }
    }).catch(console.error);
  }, []);

  const login = async (username: string, pass: string): Promise<boolean> => {
    const user = await db.dbLogin(username, pass);
    if (user) {
      setCurrentUser(user as User);
      localStorage.setItem("tm_currentUserId", user.id);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("tm_currentUserId");
  };

  const refreshTasks = async () => {
    const data = await db.getInitialData();
    setTasks(data.tasks as FullTask[]);
  };

  const addTask = async (taskData: any, initialStatus: TaskStatus = "NOT_STARTED") => {
    await db.dbAddTask({ ...taskData, status: initialStatus });
    await refreshTasks();
  };

  const updateTaskStatus = async (taskId: string, newStatus: TaskStatus) => {
    setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, status: newStatus } : t));
    await db.dbUpdateTaskStatus(taskId, newStatus);
  };

  const deleteTask = async (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    await db.dbDeleteTask(taskId);
  };

  const addTimeLog = async (taskId: string, log: Omit<TimeLog, "id" | "taskId">) => {
    await db.dbAddTimeLog(taskId, { date: new Date(log.date), hours: log.hours, description: log.description || undefined });
    await refreshTasks();
  };

  const hasUnreadNotifications = (userId: string) =>
    tasks.some((t) => t.assigneeId === userId && t.status === "NOT_STARTED");

  const sendBroadcast = async (message: string) => {
    if (!currentUser || currentUser.role === "EMPLOYEE") return;
    await db.dbSendBroadcast({ message, authorId: currentUser.id });
    const data = await db.getInitialData();
    setBroadcasts(data.broadcasts as BroadcastMessage[]);
  };

  const addUser = async (data: any) => {
    await db.dbAddUser(data);
    const dbData = await db.getInitialData();
    setUsers(dbData.users as User[]);
  };

  if (!isClient) return null;

  return (
    <TaskContext.Provider
      value={{
        currentUser,
        users,
        tasks,
        broadcasts,
        login,
        logout,
        addTask,
        updateTaskStatus,
        deleteTask,
        addTimeLog,
        hasUnreadNotifications,
        sendBroadcast,
        addUser,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used within a TaskProvider");
  return ctx;
};
