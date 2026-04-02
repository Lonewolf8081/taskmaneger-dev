import { PrismaClient } from "./app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";
import path from "node:path";

const url = `file:${path.join(process.cwd(), "prisma", "dev.db")}`;
const libsql = createClient({ url });
// @ts-ignore – Client type differs slightly from adapter's Config type at TS level
const adapter = new PrismaLibSql(libsql);
// @ts-ignore
const prisma = new PrismaClient({ adapter });

async function main() {
  const users = await prisma.user.findMany();
  console.log("Users:", users.length, "✅");
}

main().catch(e => {
  console.error("Error:", e.message);
  process.exit(1);
});
