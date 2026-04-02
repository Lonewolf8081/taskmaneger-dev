import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../app/generated/prisma/client";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "dev.db");
const url = `file:${dbPath}`;

// @ts-ignore
const adapter = new PrismaLibSql({ url });
// @ts-ignore
const prisma = new PrismaClient({ adapter });

async function resetPasswords() {
  const result = await prisma.user.updateMany({ data: { password: "1234" } });
  console.log(`✅ Reset ${result.count} users password to 1234`);
  await prisma.$disconnect();
}

resetPasswords().catch(e => { console.error(e.message); process.exit(1); });
