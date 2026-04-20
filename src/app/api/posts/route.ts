import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const postSchema = z.object({
  title: z.string().min(5),
  slug: z.string().min(5),
  excerpt: z.string().optional(),
  content: z.string().min(50),
  category: z.string(),
  status: z.enum(['DRAFT', 'PUBLISHED']).optional(),
})

export async function POST(req: NextRequest) {
  try {
    const data = postSchema.parse(await req.json())
    const post = await prisma.post.create({
      data: { ...data, status: data.status || 'DRAFT', publishedAt: data.status === 'PUBLISHED' ? new Date() : null }
    })
    return NextResponse.json({ post }, { status: 201 })
  } catch (e) { return NextResponse.json({ error: 'Failed to create post' }, { status: 400 }) }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const status = searchParams.get('status')
  const where: any = {}
  if (category && category !== 'all') where.category = category
  if (status) where.status = status
  else where.status = 'PUBLISHED'
  const posts = await prisma.post.findMany({ where, orderBy: { createdAt: 'desc' } })
  return NextResponse.json({ posts })
}