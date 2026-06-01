import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

const companies = [
  { name: "Google", levels: ["L3", "L4", "L5"], titles: ["Software Engineer", "Senior Software Engineer", "Staff Engineer"] },
  { name: "Microsoft", levels: ["SDE1", "SDE2", "SDE3", "Senior"], titles: ["Software Engineer", "Senior Software Engineer", "Principal Engineer"] },
  { name: "Amazon", levels: ["SDE1", "SDE2", "SDE3"], titles: ["Software Engineer", "Senior Software Engineer", "Applied Scientist"] },
  { name: "Flipkart", levels: ["SDE1", "SDE2", "SDE3"], titles: ["Software Engineer", "Senior Software Engineer", "Engineering Manager"] },
  { name: "Razorpay", levels: ["SDE1", "SDE2", "Senior"], titles: ["Backend Engineer", "Full Stack Engineer", "Tech Lead"] },
  { name: "Zepto", levels: ["SDE2", "SDE3", "Senior"], titles: ["Software Engineer", "Senior Engineer", "Lead Engineer"] },
  { name: "PhonePe", levels: ["SDE1", "SDE2", "Senior", "Staff"], titles: ["Software Engineer", "Senior Software Engineer", "Staff Engineer"] },
  { name: "Swiggy", levels: ["SDE1", "SDE2", "SDE3"], titles: ["Software Engineer", "Senior Software Engineer", "Engineering Manager"] },
  { name: "Meesho", levels: ["SDE1", "SDE2", "Senior"], titles: ["Software Engineer", "Senior Software Engineer", "Data Scientist"] },
  { name: "Atlassian", levels: ["L3", "L4", "L5"], titles: ["Software Engineer", "Senior Software Engineer", "Principal Engineer"] },
]

const locations = ["Bangalore", "Mumbai", "Hyderabad", "Pune", "Remote", "Gurgaon", "Chennai"]
const currencies = ["INR"]

interface SeedSalary {
  company: string
  companySlug: string
  jobTitle: string
  level: string
  baseSalary: number
  bonus: number
  stock: number
  totalComp: number
  location: string
  currency: string
  yearsOfExp: number
  userId: string
}

function slugify(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-")
}

function randomInRange(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min))
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

async function main() {
  const hashedPassword = await bcrypt.hash("password123", 12)

  const user = await prisma.user.upsert({
    where: { email: "demo@compintel.com" },
    update: {},
    create: {
      email: "demo@compintel.com",
      name: "Demo User",
      password: hashedPassword,
    },
  })

  const existingCount = await prisma.salary.count()
  if (existingCount > 0) {
    console.log(`Database already has ${existingCount} entries. Skipping seed.`)
    return
  }

  const salaries: SeedSalary[] = []

  companies.forEach((company) => {
    const numEntries = 3 + Math.floor(Math.random() * 4)
    for (let i = 0; i < numEntries; i++) {
      const level = pick(company.levels)
      const baseMin = level === "L3" || level === "SDE1" ? 1200000 : level === "L4" || level === "SDE2" ? 2000000 : level === "L5" || level === "SDE3" ? 3500000 : level === "Senior" ? 4500000 : 5500000
      const baseMax = level === "L3" || level === "SDE1" ? 2500000 : level === "L4" || level === "SDE2" ? 4000000 : level === "L5" || level === "SDE3" ? 6000000 : level === "Senior" ? 8000000 : 12000000

      const baseSalary = randomInRange(baseMin, baseMax)
      const bonus = Math.random() > 0.2 ? randomInRange(100000, Math.round(baseSalary * 0.25)) : 0
      const stock = Math.random() > 0.4 ? randomInRange(500000, Math.round(baseSalary * 0.8)) : 0
      const totalComp = baseSalary + bonus + stock
      const location = pick(locations)
      const yearsOfExp = randomInRange(
        level === "L3" || level === "SDE1" ? 0 : level === "L4" || level === "SDE2" ? 2 : level === "L5" || level === "SDE3" ? 5 : 7,
        level === "L3" || level === "SDE1" ? 3 : level === "L4" || level === "SDE2" ? 6 : level === "L5" || level === "SDE3" ? 10 : 15
      )

      salaries.push({
        company: company.name,
        companySlug: slugify(company.name),
        jobTitle: pick(company.titles),
        level,
        baseSalary,
        bonus,
        stock,
        totalComp,
        location,
        currency: "INR",
        yearsOfExp,
        userId: user.id,
      })
    }
  })

  await prisma.salary.createMany({ data: salaries })

  console.log(`Seeded ${salaries.length} salary entries across ${companies.length} companies.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
