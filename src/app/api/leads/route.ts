import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  businessName: z.string().optional(),
  serviceInterest: z.enum(['TECH', 'SOLAR']),
  message: z.string().min(10),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = leadSchema.parse(body)
    const lead = await prisma.lead.create({ data: { ...data, status: 'NEW', source: 'website' } })
    return NextResponse.json({ lead }, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Failed to create lead' }, { status: 400 }) }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const division = searchParams.get('division')
  const where = division && division !== 'ALL' ? { serviceInterest: division as 'TECH' | 'SOLAR' } : {}
  const leads = await prisma.lead.findMany({ where, orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ leads })
}