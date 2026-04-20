import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const updateSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'CLOSED_WON', 'CLOSED_LOST']).optional(),
  notes: z.string().optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = updateSchema.parse(await req.json())
    const lead = await prisma.lead.update({ where: { id: params.id }, data: { ...data, updatedAt: new Date() } })
    return NextResponse.json({ lead })
  } catch (e) { return NextResponse.json({ error: 'Failed to update lead' }, { status: 400 }) }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.lead.delete({ where: { id: params.id } })
    return NextResponse.json({ message: 'Deleted' })
  } catch (e) { return NextResponse.json({ error: 'Failed to delete' }, { status: 400 }) }
}