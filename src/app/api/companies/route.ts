import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const companies = await prisma.salary.groupBy({
      by: ["company", "companySlug"],
      _count: { id: true },
      _avg: { baseSalary: true, totalComp: true, yearsOfExp: true },
      orderBy: { _count: { id: "desc" as const } },
    })

    const result = companies.map((c) => ({
      name: c.company,
      slug: c.companySlug,
      count: c._count.id,
      avgBase: Math.round(c._avg.baseSalary || 0),
      avgTotal: Math.round(c._avg.totalComp || 0),
      avgYoe: Math.round((c._avg.yearsOfExp || 0) * 10) / 10,
    }))

    return NextResponse.json({ companies: result })
  } catch {
    return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 })
  }
}
