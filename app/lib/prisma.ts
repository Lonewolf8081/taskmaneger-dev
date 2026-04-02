import { PrismaClient } from "@/app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import path from "node:path";
import { pathToFileURL } from "node:url";

const globalForPrisma = global as unknown as { prisma: any };

function createPrisma() {
  // Always use an absolute path for the SQLite database to avoid SQLITE_READONLY errors
  // on macOS when the path contains spaces.
  const dbPath = path.join(process.cwd(), "dev.db");
  const url = pathToFileURL(dbPath).href;
  
  console.log("Prisma connecting to:", url);

  // @ts-ignore
  const adapter = new PrismaLibSql({ url });
  // @ts-ignore
  return new PrismaClient({ adapter });
}

export const prisma: PrismaClient = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
