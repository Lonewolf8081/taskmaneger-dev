import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../app/generated/prisma/client";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "dev.db");
const url = `file:${dbPath}`;
console.log("Connecting to:", url);

// PrismaLibSql takes a Config { url }, not a pre-created client
// @ts-ignore
const adapter = new PrismaLibSql({ url });
// @ts-ignore
const prisma = new PrismaClient({ adapter });

const PASS = "1234";

const USERS = [
  { id: "sa1", name: "Monkey D. Luffy",     username: "superadmin", password: PASS, role: "SUPER_ADMIN", avatar: "👑", phone: "+1 555-0100", email: "dragon@taskmaster.app",  designation: "Chief Executive",        department: "Executive",    employeeId: "EXEC-001" },
  { id: "a1",  name: "Monkey D. Ace",        username: "admin",      password: PASS, role: "ADMIN",       avatar: "🍖", phone: "+1 555-0101", email: "ace@taskmaster.app",     designation: "Engineering Lead",       department: "Engineering",  employeeId: "ENG-001" },
  { id: "a2",  name: "Roronoa Zoro",          username: "admin2",     password: PASS, role: "ADMIN",       avatar: "⚔️", phone: "+1 555-0102", email: "zoro@taskmaster.app",    designation: "Design Lead",            department: "Design",       employeeId: "DSN-001" },
  { id: "e1",  name: "Nami",                  username: "employee1",  password: PASS, role: "EMPLOYEE",    avatar: "💰", phone: "+1 555-0111", email: "nami@taskmaster.app",    designation: "Frontend Engineer",      department: "Engineering",  employeeId: "ENG-101" },
  { id: "e2",  name: "Usopp",                 username: "employee2",  password: PASS, role: "EMPLOYEE",    avatar: "🤥", phone: "+1 555-0112", email: "usopp@taskmaster.app",   designation: "Backend Engineer",       department: "Engineering",  employeeId: "ENG-102" },
  { id: "e3",  name: "Sanji",                 username: "employee3",  password: PASS, role: "EMPLOYEE",    avatar: "🍳", phone: "+1 555-0113", email: "sanji@taskmaster.app",   designation: "Data Scientist",         department: "Engineering",  employeeId: "ENG-103" },
  { id: "e4",  name: "Tony Tony Chopper",     username: "employee4",  password: PASS, role: "EMPLOYEE",    avatar: "🦌", phone: "+1 555-0114", email: "chopper@taskmaster.app", designation: "QA Engineer",            department: "Engineering",  employeeId: "ENG-104" },
  { id: "e5",  name: "Nico Robin",            username: "employee5",  password: PASS, role: "EMPLOYEE",    avatar: "🌸", phone: "+1 555-0115", email: "robin@taskmaster.app",   designation: "UI Designer",            department: "Design",       employeeId: "DSN-101" },
  { id: "e6",  name: "Franky",                username: "employee6",  password: PASS, role: "EMPLOYEE",    avatar: "🦾", phone: "+1 555-0116", email: "franky@taskmaster.app",  designation: "UX Researcher",          department: "Design",       employeeId: "DSN-102" },
  { id: "e7",  name: "Brook",                 username: "employee7",  password: PASS, role: "EMPLOYEE",    avatar: "💀", phone: "+1 555-0117", email: "brook@taskmaster.app",   designation: "Security Analyst",       department: "Engineering",  employeeId: "ENG-105" },
  { id: "e8",  name: "Jinbe",                 username: "employee8",  password: PASS, role: "EMPLOYEE",    avatar: "🦈", phone: "+1 555-0118", email: "jinbe@taskmaster.app",   designation: "DevOps Engineer",        department: "Engineering",  employeeId: "ENG-106" },
  { id: "e9",  name: "Trafalgar Law",         username: "employee9",  password: PASS, role: "EMPLOYEE",    avatar: "⚕️", phone: "+1 555-0119", email: "law@taskmaster.app",     designation: "Fullstack Developer",   department: "Engineering",  employeeId: "ENG-107" },
  { id: "e10", name: "Boa Hancock",           username: "employee10", password: PASS, role: "EMPLOYEE",    avatar: "🐍", phone: "+1 555-0120", email: "hancock@taskmaster.app", designation: "Systems Administrator",  department: "Engineering",  employeeId: "ENG-108" },
];

async function seed() {
  const count = await prisma.user.count();
  console.log("Existing users:", count);
  
  if (count === 0) {
    for (const u of USERS) {
      // @ts-ignore
      await prisma.user.create({ data: u });
      console.log("  ✅", u.role.padEnd(12), u.name);
    }
    console.log(`\n🎉 Seeded ${USERS.length} users: 1 super admin, 2 admins, 10 employees`);
  } else {
    console.log("ℹ️  Database already has users:");
    const users = await prisma.user.findMany({ select: { username: true, role: true, name: true } });
    users.forEach((u: any) => console.log(" -", u.role.padEnd(12), u.username));
    console.log("Run 'npx prisma migrate reset --force' to clear and re-seed.");
  }
  
  await prisma.$disconnect();
}

seed().catch(e => { console.error("❌ Seed error:", e.message); process.exit(1); });
