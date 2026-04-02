"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Role = "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE";

export type User = {
  id: string;
  name: string;
  username: string;
  password?: string;
  role: Role;
  avatar: string;
  phone: string;
  email: string;
  designation: string;
  department: string;
  employeeId: string;
};

export type TaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "PENDING_APPROVAL" | "APPROVED" | "REJECTED";

export type TimeLog = {
  id: string;
  date: string;
  hours: number;
  description: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  assigneeId: string;
  createdById: string;
  createdAt: string;
  dueDate?: string;
  timeLogs: TimeLog[];
};

export type BroadcastMessage = {
  id: string;
  message: string;
  authorId: string;
  createdAt: string;
};

type TaskContextType = {
  currentUser: User | null;
  users: User[];
  tasks: Task[];
  broadcasts: BroadcastMessage[];
  login: (username: string, pass: string) => boolean;
  logout: () => void;
  addTask: (task: Omit<Task, "id" | "createdAt" | "status" | "timeLogs">, initialStatus?: TaskStatus) => void;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  deleteTask: (taskId: string) => void;
  addTimeLog: (taskId: string, log: Omit<TimeLog, "id">) => void;
  hasUnreadNotifications: (userId: string) => boolean;
  sendBroadcast: (message: string) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const COMMON_PASS = "1234";

const MOCK_USERS: User[] = [
  // Super Admin
  { id: "sa1", name: "Sarah System", username: "superadmin", password: COMMON_PASS, role: "SUPER_ADMIN", avatar: "👑", phone: "+1 555-0100", email: "sarah@taskmaster.app", designation: "Chief Exec", department: "Executive", employeeId: "EXEC-001" },
  // Admins
  { id: "a1", name: "Alex Admin", username: "admin1", password: COMMON_PASS, role: "ADMIN", avatar: "👨‍💼", phone: "+1 555-0101", email: "alex@taskmaster.app", designation: "Engineering Lead", department: "Engineering", employeeId: "ENG-001" },
  { id: "a2", name: "Amanda Admin", username: "admin2", password: COMMON_PASS, role: "ADMIN", avatar: "👩‍💼", phone: "+1 555-0102", email: "amanda@taskmaster.app", designation: "Design Lead", department: "Design", employeeId: "DSN-001" },
  // Employees
  { id: "e1", name: "Bob Builder", username: "employee1", password: COMMON_PASS, role: "EMPLOYEE", avatar: "👨‍🔧", phone: "+1 555-0111", email: "bob@taskmaster.app", designation: "Frontend Engineer", department: "Engineering", employeeId: "ENG-101" },
  { id: "e2", name: "Charlie Coder", username: "employee2", password: COMMON_PASS, role: "EMPLOYEE", avatar: "👨‍💻", phone: "+1 555-0112", email: "charlie@taskmaster.app", designation: "Backend Engineer", department: "Engineering", employeeId: "ENG-102" },
  { id: "e3", name: "Diana Data", username: "employee3", password: COMMON_PASS, role: "EMPLOYEE", avatar: "👩‍🔬", phone: "+1 555-0113", email: "diana@taskmaster.app", designation: "Data Scientist", department: "Engineering", employeeId: "ENG-103" },
  { id: "e4", name: "Evan Explorer", username: "employee4", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🏃‍♂️", phone: "+1 555-0114", email: "evan@taskmaster.app", designation: "QA Tester", department: "Engineering", employeeId: "ENG-104" },
  { id: "e5", name: "Fiona Figma", username: "employee5", password: COMMON_PASS, role: "EMPLOYEE", avatar: "👩‍🎨", phone: "+1 555-0115", email: "fiona@taskmaster.app", designation: "UI Designer", department: "Design", employeeId: "DSN-101" },
  { id: "e6", name: "George Graphic", username: "employee6", password: COMMON_PASS, role: "EMPLOYEE", avatar: "👨‍🎨", phone: "+1 555-0116", email: "george@taskmaster.app", designation: "UX Researcher", department: "Design", employeeId: "DSN-102" },
  { id: "e7", name: "Hannah Hash", username: "employee7", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🕵️‍♀️", phone: "+1 555-0117", email: "hannah@taskmaster.app", designation: "Security Analyst", department: "Engineering", employeeId: "ENG-105" },
  { id: "e8", name: "Ian Infra", username: "employee8", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🏗️", phone: "+1 555-0118", email: "ian@taskmaster.app", designation: "DevOps Engineer", department: "Engineering", employeeId: "ENG-106" },
  { id: "e9", name: "Julia Java", username: "employee9", password: COMMON_PASS, role: "EMPLOYEE", avatar: "☕", phone: "+1 555-0119", email: "julia@taskmaster.app", designation: "Fullstack Developer", department: "Engineering", employeeId: "ENG-107" },
  { id: "e10", name: "Kevin Key", username: "employee10", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🔑", phone: "+1 555-0120", email: "kevin@taskmaster.app", designation: "Systems Administrator", department: "Engineering", employeeId: "ENG-108" },
];

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [broadcasts, setBroadcasts] = useState<BroadcastMessage[]>([]);
  const [users] = useState<User[]>(MOCK_USERS);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const savedUser = localStorage.getItem("tm_currentUser");
    if (savedUser) {
      setCurrentUserState(JSON.parse(savedUser));
    }

    const savedTasks = localStorage.getItem("tm_tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }

    const savedBroadcasts = localStorage.getItem("tm_broadcasts");
    if (savedBroadcasts) {
      setBroadcasts(JSON.parse(savedBroadcasts));
    }
  }, []);

  const login = (username: string, pass: string) => {
    const user = users.find(u => u.username === username && u.password === pass);
    if (user) {
      setCurrentUserState(user);
      localStorage.setItem("tm_currentUser", JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUserState(null);
    localStorage.removeItem("tm_currentUser");
  };

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem("tm_tasks", JSON.stringify(newTasks));
  };

  const addTask = (taskData: Omit<Task, "id" | "createdAt" | "status" | "timeLogs">, initialStatus: TaskStatus = "NOT_STARTED") => {
    const newTask: Task = {
      ...taskData,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
      status: initialStatus,
      timeLogs: [],
    };
    saveTasks([newTask, ...tasks]);
  };

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    saveTasks(tasks.map((t) => t.id === taskId ? { ...t, status: newStatus } : t));
  };

  const deleteTask = (taskId: string) => {
    saveTasks(tasks.filter((t) => t.id !== taskId));
  };

  const addTimeLog = (taskId: string, log: Omit<TimeLog, "id">) => {
    const newLog: TimeLog = { ...log, id: Math.random().toString(36).substring(2, 9) };
    saveTasks(tasks.map((t) => 
      t.id === taskId ? { ...t, timeLogs: [...(t.timeLogs || []), newLog] } : t
    ));
  };

  const hasUnreadNotifications = (userId: string) => {
    return tasks.some(t => t.assigneeId === userId && t.status === "NOT_STARTED");
  };

  const sendBroadcast = (message: string) => {
    if (!currentUser || currentUser.role === "EMPLOYEE") return;
    const newBroadcast: BroadcastMessage = {
      id: Math.random().toString(36).substring(2, 9),
      message,
      authorId: currentUser.id,
      createdAt: new Date().toISOString(),
    };
    const updated = [newBroadcast, ...broadcasts];
    setBroadcasts(updated);
    localStorage.setItem("tm_broadcasts", JSON.stringify(updated));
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
