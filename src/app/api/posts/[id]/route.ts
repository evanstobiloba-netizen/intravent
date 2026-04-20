import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const updateSchema = z.object({
  title: z.string().min(5).optional(),
  content: z.string().min(50).optional(),
  category: z.string().optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
})

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const data = updateSchema.parse(await req.json())
    const post = await prisma.post.update({ where: { id: params.id }, data: { ...data, updatedAt: new Date() } })
    return NextResponse.json({ post })
  } catch (e) { return NextResponse.json({ error: 'Failed to update post' }, { status: 400 }) }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.post.delete({ where: { id: params.id } })
    return NextResponse.json({ message: 'Deleted' })
  } catch (e) { return NextResponse.json({ error: 'Failed to delete' }, { status: 400 }) }
}