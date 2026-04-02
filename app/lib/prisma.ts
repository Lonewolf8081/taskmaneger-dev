import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "node:path";

const globalForPrisma = global as unknown as { prisma: any };

function createPrisma() {
  const dbPath = path.join(process.cwd(), "dev.db");
  const url = process.env.DATABASE_URL ?? `file:${dbPath}`;
  // PrismaLibSql takes a Config object { url }, NOT a createClient() result
  // @ts-ignore
  const adapter = new PrismaLibSql({ url });
  // @ts-ignore
  return new PrismaClient({ adapter });
}

export const prisma: PrismaClient = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
