import { PrismaClient } from "@/app/generated/prisma/client";

const globalForPrisma = global as unknown as { prisma: any };

// @ts-ignore
export const prisma = globalForPrisma.prisma || new PrismaClient({ datasources: { db: { url: process.env.DATABASE_URL || "file:./dev.db" } } });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
