import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeCompanyName, slugify } from "@/lib"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const companiesParam = searchParams.get("companies")

    if (!companiesParam) {
      return NextResponse.json({ error: "Provide ?companies=Google,Microsoft,Meta" }, { status: 400 })
    }

    const companyNames = companiesParam.split(",").map((c) => normalizeCompanyName(c.trim()))
    const slugs = companyNames.map((n) => slugify(n))

    const salaries = await prisma.salary.findMany({
      where: { companySlug: { in: slugs } },
    })

    const byCompany: Record<string, typeof salaries> = {}
    slugs.forEach((slug) => {
      byCompany[slug] = salaries.filter((s) => s.companySlug === slug)
    })

    const allLevels = [...new Set(salaries.map((s) => s.level))].sort()

    const companiesData = slugs.map((slug) => {
      const companySalaries = byCompany[slug] || []
      const totalBase = companySalaries.reduce((s, sal) => s + sal.baseSalary, 0)
      const totalComp = companySalaries.reduce((s, sal) => s + sal.totalComp, 0)
      const levelData = allLevels.map((level) => {
        const levelSalaries = companySalaries.filter((s) => s.level === level)
        const avg = levelSalaries.length
          ? Math.round(levelSalaries.reduce((s, sal) => s + sal.totalComp, 0) / levelSalaries.length)
          : 0
        return { level, avgTotal: avg }
      })

      return {
        name: companySalaries[0]?.company || normalizeCompanyName(slug),
        slug,
        count: companySalaries.length,
        avgBase: companySalaries.length ? Math.round(totalBase / companySalaries.length) : 0,
        avgTotal: companySalaries.length ? Math.round(totalComp / companySalaries.length) : 0,
        levelData,
      }
    })

    const chartData = allLevels.map((level) => {
      const point: Record<string, string | number> = { level }
      slugs.forEach((slug) => {
        const company = companiesData.find((c) => c.slug === slug)
        const ld = company?.levelData.find((l) => l.level === level)
        point[company?.name || slug] = ld?.avgTotal || 0
      })
      return point
    })

    return NextResponse.json({ companies: companiesData, chartData, allLevels })
  } catch {
    return NextResponse.json({ error: "Failed to fetch comparison data" }, { status: 500 })
  }
}
