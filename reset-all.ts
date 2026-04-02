import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./app/generated/prisma/client";
import { pathToFileURL } from "node:url";
import path from "node:path";

async function main() {
  const dbPath = path.join(process.cwd(), "dev.db");
  const url = pathToFileURL(dbPath).href;
  console.log("Connecting to:", url);

  // @ts-ignore
  const adapter = new PrismaLibSql({ url });
  // @ts-ignore
  const prisma = new PrismaClient({ adapter });

  try {
    const result = await prisma.user.updateMany({
      data: { password: "1234" }
    });
    console.log(`✅ Reset ${result.count} users password to 1234`);
    
    const users = await prisma.user.findMany({ 
      select: { username: true, role: true, name: true, password: true } 
    });
    console.log("Current Users in DB:");
    users.forEach(u => console.log(` - [${u.role}] ${u.username}: ${u.password} (${u.name})`));
    
  } catch (err: any) {
    console.error("❌ Error:", err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
