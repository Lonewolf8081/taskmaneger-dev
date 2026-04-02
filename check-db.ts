import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "./app/generated/prisma/client";
import { pathToFileURL } from "node:url";
import path from "node:path";

async function main() {
  const dbPath = path.join(process.cwd(), "dev.db");
  const url = pathToFileURL(dbPath).href;
  console.log("Checking DB at:", url);

  // @ts-ignore
  const adapter = new PrismaLibSql({ url });
  // @ts-ignore
  const prisma = new PrismaClient({ adapter });

  try {
    const users = await prisma.user.findMany({ 
      select: { username: true, role: true, name: true, password: true } 
    });
    console.log("Users in DB:");
    users.forEach(u => console.log(` - [${u.role}] ${u.username}: ${u.password} (${u.name})`));
    
    // Test write
    console.log("Testing write...");
    const testUser = await prisma.user.findFirst();
    if (testUser) {
      await prisma.user.update({
        where: { id: testUser.id },
        data: { name: testUser.name } // No actual change, just a write test
      });
      console.log("✅ Write successful!");
    }
  } catch (err: any) {
    console.error("❌ Error:", err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
