import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeCompanyName, slugify, calculateTotalComp } from "@/lib"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const company = searchParams.get("company")
    const level = searchParams.get("level")
    const location = searchParams.get("location")
    const role = searchParams.get("role")
    const yoeMin = searchParams.get("yoeMin")
    const yoeMax = searchParams.get("yoeMax")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "50")
    const sortBy = searchParams.get("sortBy") || "createdAt"
    const sortOrder = searchParams.get("sortOrder") || "desc"
    const search = searchParams.get("search") || ""

    const where: any = {}
    if (company) where.companySlug = slugify(company)
    if (level) where.level = level
    if (location) where.location = location
    if (role) where.jobTitle = role
    if (yoeMin || yoeMax) {
      where.yearsOfExp = {}
      if (yoeMin) where.yearsOfExp.gte = parseInt(yoeMin)
      if (yoeMax) where.yearsOfExp.lte = parseInt(yoeMax)
    }
    if (search) where.company = { contains: search, mode: "insensitive" }

    const validSortFields = ["company", "jobTitle", "level", "baseSalary", "totalComp", "location", "yearsOfExp", "createdAt"]
    const orderByField = validSortFields.includes(sortBy) ? sortBy : "createdAt"

    const [salaries, total] = await Promise.all([
      prisma.salary.findMany({
        where,
        orderBy: { [orderByField]: sortOrder },
        skip: (page - 1) * limit,
        take: limit,
        include: { user: { select: { name: true, image: true } } },
      }),
      prisma.salary.count({ where }),
    ])

    return NextResponse.json({ salaries, total, page, totalPages: Math.ceil(total / limit) })
  } catch {
    return NextResponse.json({ error: "Failed to fetch salaries" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { company, jobTitle, level, baseSalary, bonus, stock, location, yearsOfExp, currency } = body

    if (!company || !jobTitle || !level || baseSalary === undefined || baseSalary === null) {
      return NextResponse.json({ error: "Missing required fields: company, jobTitle, level, baseSalary" }, { status: 400 })
    }

    if (typeof baseSalary !== "number" || baseSalary < 0) {
      return NextResponse.json({ error: "Base salary must be a positive number" }, { status: 400 })
    }
    if (bonus !== undefined && (typeof bonus !== "number" || bonus < 0)) {
      return NextResponse.json({ error: "Bonus must be a positive number" }, { status: 400 })
    }
    if (stock !== undefined && (typeof stock !== "number" || stock < 0)) {
      return NextResponse.json({ error: "Stock must be a positive number" }, { status: 400 })
    }
    if (!yearsOfExp || yearsOfExp < 0) {
      return NextResponse.json({ error: "Years of experience must be a positive number" }, { status: 400 })
    }

    const normalizedCompany = normalizeCompanyName(company)
    const companySlug = slugify(normalizedCompany)
    const bonusVal = bonus || 0
    const stockVal = stock || 0
    const totalComp = calculateTotalComp(baseSalary, bonusVal, stockVal)

    const salary = await prisma.salary.create({
      data: {
        company: normalizedCompany,
        companySlug,
        jobTitle,
        level,
        baseSalary,
        bonus: bonusVal,
        stock: stockVal,
        totalComp,
        location,
        currency: currency || "INR",
        yearsOfExp,
        userId: session.user.id,
      },
    })

    return NextResponse.json({ salary }, { status: 201 })
  } catch {
    return NextResponse.json({ error: "Failed to create salary entry" }, { status: 500 })
  }
}
