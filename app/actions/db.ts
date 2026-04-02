"use server";

import { prisma } from "@/app/lib/prisma";

export async function getInitialData() {
  const users = await prisma.user.findMany({ orderBy: { name: "asc" } });
  const tasks = await prisma.task.findMany({ orderBy: { createdAt: "desc" }, include: { timeLogs: true } });
  const broadcasts = await prisma.broadcastMessage.findMany({ orderBy: { createdAt: "desc" } });
  return { users, tasks, broadcasts };
}

export async function dbLogin(username: string, pass: string) {
  const user = await prisma.user.findUnique({ where: { username } });
  if (user && user.password === pass) return user;
  return null;
}

export async function dbUpdatePassword(userId: string, newPass: string) {
  return await prisma.user.update({ where: { id: userId }, data: { password: newPass } });
}

export async function dbAddTask(data: {
  title: string;
  description: string;
  status: string;
  assigneeId: string;
  createdById: string;
  dueDate?: Date | null;
}) {
  return await prisma.task.create({ data, include: { timeLogs: true } });
}

export async function dbUpdateTaskStatus(taskId: string, status: string) {
  return await prisma.task.update({ where: { id: taskId }, data: { status }, include: { timeLogs: true } });
}

export async function dbDeleteTask(taskId: string) {
  await prisma.task.delete({ where: { id: taskId } });
}

export async function dbAddTimeLog(taskId: string, log: { date: Date; hours: number; description?: string }) {
  return await prisma.timeLog.create({ data: { ...log, taskId } });
}

export async function dbSendBroadcast(data: { message: string; authorId: string }) {
  return await prisma.broadcastMessage.create({ data });
}

export async function dbAddUser(data: {
  name: string;
  username: string;
  role: string;
  employeeId: string;
  email: string;
}) {
  return await prisma.user.create({ data: { ...data, password: "1234" } });
}
