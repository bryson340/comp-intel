import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const salary = await prisma.salary.findUnique({ where: { id }, include: { user: { select: { name: true, image: true } } } })
    if (!salary) return NextResponse.json({ error: "Not found" }, { status: 404 })
    return NextResponse.json({ salary })
  } catch {
    return NextResponse.json({ error: "Failed to fetch salary" }, { status: 500 })
  }
}
