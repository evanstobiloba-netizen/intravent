import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const partners = await prisma.partner.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  })
  return NextResponse.json({ partners })
}

export async function POST(request: Request) {
  const data = await request.json()
  const partner = await prisma.partner.create({
    data: {
      name: data.name,
      logo: data.logo,
      website: data.website,
      category: data.category,
      order: data.order || 0,
    },
  })
  return NextResponse.json({ partner })
}