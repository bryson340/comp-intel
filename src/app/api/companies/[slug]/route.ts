import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params

    const salaries = await prisma.salary.findMany({
      where: { companySlug: slug },
      orderBy: { createdAt: "desc" },
    })

    if (salaries.length === 0) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 })
    }

    const levelBreakdown = salaries.reduce<Record<string, { count: number; avgBase: number; avgTotal: number }>>((acc, s) => {
      if (!acc[s.level]) acc[s.level] = { count: 0, avgBase: 0, avgTotal: 0 }
      acc[s.level].count++
      acc[s.level].avgBase += s.baseSalary
      acc[s.level].avgTotal += s.totalComp
      return acc
    }, {})

    const breakdown = Object.entries(levelBreakdown).map(([level, data]) => ({
      level,
      count: data.count,
      avgBase: Math.round(data.avgBase / data.count),
      avgTotal: Math.round(data.avgTotal / data.count),
    }))

    const totalBase = salaries.reduce((s, sal) => s + sal.baseSalary, 0)
    const totalComp = salaries.reduce((s, sal) => s + sal.totalComp, 0)

    return NextResponse.json({
      company: salaries[0].company,
      slug,
      totalEntries: salaries.length,
      avgBase: Math.round(totalBase / salaries.length),
      avgTotal: Math.round(totalComp / salaries.length),
      levelBreakdown: breakdown,
      salaries,
    })
  } catch {
    return NextResponse.json({ error: "Failed to fetch company" }, { status: 500 })
  }
}
