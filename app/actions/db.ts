"use server";

import { prisma } from "@/app/lib/prisma";
import type { User, Task, TimeLog, BroadcastMessage } from "@/app/generated/prisma/client";
export type { User, Task, TimeLog, BroadcastMessage };

// Include timeLogs in tasks
export type FullTask = Task & { timeLogs: TimeLog[] };

const COMMON_PASS = "1234";
const MOCK_USERS: Partial<User>[] = [
  { id: "sa1", name: "Monkey D. Luffy", username: "superadmin", password: COMMON_PASS, role: "SUPER_ADMIN", avatar: "👑", phone: "+1 555-0100", email: "dragon@taskmaster.app", designation: "Chief Exec", department: "Executive", employeeId: "EXEC-001" },
  { id: "a1", name: "Monkey D. Ace", username: "admin", password: COMMON_PASS, role: "ADMIN", avatar: "🍖", phone: "+1 555-0101", email: "luffy@taskmaster.app", designation: "Engineering Lead", department: "Engineering", employeeId: "ENG-001" },
  { id: "a2", name: "Roronoa Zoro", username: "admin2", password: COMMON_PASS, role: "ADMIN", avatar: "⚔️", phone: "+1 555-0102", email: "zoro@taskmaster.app", designation: "Design Lead", department: "Design", employeeId: "DSN-001" },
  { id: "e1", name: "Nami", username: "employee1", password: COMMON_PASS, role: "EMPLOYEE", avatar: "💰", phone: "+1 555-0111", email: "nami@taskmaster.app", designation: "Frontend Engineer", department: "Engineering", employeeId: "ENG-101" },
  { id: "e2", name: "Usopp", username: "employee2", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🤥", phone: "+1 555-0112", email: "usopp@taskmaster.app", designation: "Backend Engineer", department: "Engineering", employeeId: "ENG-102" },
  { id: "e3", name: "Sanji", username: "employee3", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🍳", phone: "+1 555-0113", email: "sanji@taskmaster.app", designation: "Data Scientist", department: "Engineering", employeeId: "ENG-103" },
  { id: "e4", name: "Tony Tony Chopper", username: "employee4", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🦌", phone: "+1 555-0114", email: "chopper@taskmaster.app", designation: "QA Tester", department: "Engineering", employeeId: "ENG-104" },
  { id: "e5", name: "Nico Robin", username: "employee5", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🌸", phone: "+1 555-0115", email: "robin@taskmaster.app", designation: "UI Designer", department: "Design", employeeId: "DSN-101" },
  { id: "e6", name: "Franky", username: "employee6", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🦾", phone: "+1 555-0116", email: "franky@taskmaster.app", designation: "UX Researcher", department: "Design", employeeId: "DSN-102" },
  { id: "e7", name: "Brook", username: "employee7", password: COMMON_PASS, role: "EMPLOYEE", avatar: "💀", phone: "+1 555-0117", email: "brook@taskmaster.app", designation: "Security Analyst", department: "Engineering", employeeId: "ENG-105" },
  { id: "e8", name: "Jinbe", username: "employee8", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🦈", phone: "+1 555-0118", email: "jinbe@taskmaster.app", designation: "DevOps Engineer", department: "Engineering", employeeId: "ENG-106" },
  { id: "e9", name: "Trafalgar Law", username: "employee9", password: COMMON_PASS, role: "EMPLOYEE", avatar: "⚕️", phone: "+1 555-0119", email: "law@taskmaster.app", designation: "Fullstack Developer", department: "Engineering", employeeId: "ENG-107" },
  { id: "e10", name: "Boa Hancock", username: "employee10", password: COMMON_PASS, role: "EMPLOYEE", avatar: "🐍", phone: "+1 555-0120", email: "hancock@taskmaster.app", designation: "Systems Administrator", department: "Engineering", employeeId: "ENG-108" },
];

export async function seedDatabaseIfNeeded() {
  const count = await prisma.user.count();
  if (count === 0) {
    for (const u of MOCK_USERS) {
      await prisma.user.create({
        data: u as User,
      });
    }
  }
}

export async function getInitialData() {
  await seedDatabaseIfNeeded();

  const users = await prisma.user.findMany({
    orderBy: { name: 'asc' }
  });
  
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
    include: { timeLogs: true }
  });

  const broadcasts = await prisma.broadcastMessage.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return { users, tasks, broadcasts };
}

export async function dbLogin(username: string, pass: string) {
  const user = await prisma.user.findUnique({ where: { username } });
  if (user && user.password === pass) {
    return user;
  }
  return null;
}

export async function dbUpdatePassword(userId: string, newPass: string) {
  return await prisma.user.update({
    where: { id: userId },
    data: { password: newPass }
  });
}

export async function dbAddTask(data: { title: string, description: string, status: string, assigneeId: string, createdById: string }) {
  return await prisma.task.create({
    data,
    include: { timeLogs: true }
  });
}

export async function dbUpdateTaskStatus(taskId: string, status: string) {
  return await prisma.task.update({
    where: { id: taskId },
    data: { status },
    include: { timeLogs: true }
  });
}

export async function dbDeleteTask(taskId: string) {
  return await prisma.task.delete({
    where: { id: taskId }
  });
}

export async function dbAddTimeLog(taskId: string, log: { date: Date, hours: number, description?: string }) {
  return await prisma.timeLog.create({
    data: {
      ...log,
      taskId,
    }
  });
}

export async function dbSendBroadcast(data: { message: string, authorId: string }) {
  return await prisma.broadcastMessage.create({
    data
  });
}

export async function dbAddUser(data: { name: string, username: string, role: string, employeeId: string, email: string }) {
  return await prisma.user.create({
    data: {
      ...data,
      password: "1234",
    }
  });
}
