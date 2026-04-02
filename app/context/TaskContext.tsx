"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import * as db from "@/app/actions/db";
import type { User, TimeLog, BroadcastMessage, FullTask } from "@/app/actions/db";

// Re-export type aliases to maintain backward compatibility
export type { User, TimeLog, BroadcastMessage };
export type Task = FullTask;
export type TaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "PENDING_APPROVAL" | "APPROVED" | "REJECTED";
export type Role = "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE";

export type TaskContextType = {
  currentUser: User | null;
  users: User[];
  tasks: Task[];
  broadcasts: BroadcastMessage[];
  login: (username: string, pass: string) => Promise<boolean>;
  logout: () => void;
  addTask: (task: Omit<Task, "id" | "createdAt" | "status" | "timeLogs">, initialStatus?: TaskStatus) => Promise<void>;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  addTimeLog: (taskId: string, log: Omit<TimeLog, "id" | "taskId">) => Promise<void>;
  hasUnreadNotifications: (userId: string) => boolean;
  sendBroadcast: (message: string) => Promise<void>;
  addUser: (data: any) => Promise<void>;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Fetch real datastore contents via Server Actions
    db.getInitialData().then((data) => {
      setUsers(data.users as User[]);
      setTasks(data.tasks as unknown as Task[]);
      setBroadcasts(data.broadcasts as BroadcastMessage[]);

      const savedUserId = localStorage.getItem("tm_currentUserId");
      if (savedUserId) {
        const found = (data.users as User[]).find((u: User) => u.id === savedUserId);
        if (found) setCurrentUserState(found as User);
      }
    });
  }, []);

  const login = async (username: string, pass: string) => {
    const user = await db.dbLogin(username, pass);
    if (user) {
      setCurrentUserState(user as User);
      localStorage.setItem("tm_currentUserId", user.id);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUserState(null);
    localStorage.removeItem("tm_currentUserId");
  };

  const addTask = async (taskData: any, initialStatus: TaskStatus = "NOT_STARTED") => {
    const tempId = "temp-" + Date.now();
    const newTask = {
      ...taskData,
      id: tempId,
      createdAt: new Date(),
      status: initialStatus,
      timeLogs: [],
    };
    setTasks([newTask, ...tasks]); // Optimistic
    
    await db.dbAddTask({
      title: taskData.title,
      description: taskData.description,
      assigneeId: taskData.assigneeId,
      createdById: taskData.createdById,
      status: initialStatus
    });
    
    const data = await db.getInitialData();
    setTasks(data.tasks as unknown as Task[]);
  };

  const updateTaskStatus = async (taskId: string, newStatus: TaskStatus) => {
    setTasks(tasks.map((t) => t.id === taskId ? { ...t, status: newStatus } : t));
    if (!taskId.startsWith("temp-")) {
      await db.dbUpdateTaskStatus(taskId, newStatus);
    }
  };

  const deleteTask = async (taskId: string) => {
    setTasks(tasks.filter((t) => t.id !== taskId));
    if (!taskId.startsWith("temp-")) {
      await db.dbDeleteTask(taskId);
    }
  };

  const addTimeLog = async (taskId: string, log: Omit<TimeLog, "id" | "taskId">) => {
    const newLog = { ...log, id: "temp-" + Date.now(), taskId };
    setTasks(tasks.map((t) => 
      t.id === taskId ? { ...t, timeLogs: [...(t.timeLogs || []), newLog] } : t
    ));
    
    if (!taskId.startsWith("temp-")) {
      await db.dbAddTimeLog(taskId, {
        date: new Date(log.date),
        hours: log.hours,
        description: log.description || undefined
      });
      const data = await db.getInitialData();
      setTasks(data.tasks as unknown as Task[]);
    }
  };

  const hasUnreadNotifications = (userId: string) => {
    return tasks.some(t => t.assigneeId === userId && t.status === "NOT_STARTED");
  };

  const sendBroadcast = async (message: string) => {
    if (!currentUser || currentUser.role === "EMPLOYEE") return;
    
    const newBroadcast = {
      id: "temp-" + Date.now(),
      message,
      authorId: currentUser.id,
      createdAt: new Date(),
    } as unknown as BroadcastMessage;
    
    setBroadcasts([newBroadcast, ...broadcasts]);
    await db.dbSendBroadcast({ message, authorId: currentUser.id });
    
    const data = await db.getInitialData();
    setBroadcasts(data.broadcasts as BroadcastMessage[]);
  };

  const addUser = async (data: any) => {
    const tempUser = { ...data, id: "temp-" + Date.now(), password: "1234" } as User;
    setUsers([...users, tempUser].sort((a, b) => a.name.localeCompare(b.name)));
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
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};
