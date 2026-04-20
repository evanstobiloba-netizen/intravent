import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(10),
  shortDesc: z.string().optional(),
  price: z.number().min(0),
  salePrice: z.number().min(0).optional(),
  category: z.enum(['SOFTWARE', 'AI_TOOL', 'TEMPLATE', 'COURSE', 'CONSULTATION']),
  features: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
  demoUrl: z.string().url().optional(),
  downloadUrl: z.string().url().optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'ARCHIVED']).optional(),
  featured: z.boolean().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = productSchema.parse(body)
    
    const product = await prisma.product.create({
      data: {
        ...data,
        status: data.status || 'ACTIVE',
      },
    })
    
    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error('Product creation error:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 400 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const status = searchParams.get('status')
    const featured = searchParams.get('featured')

    const where: Record<string, unknown> = {}
    
    if (category && category !== 'all') where.category = category
    if (status) where.status = status
    else where.status = 'ACTIVE'
    if (featured === 'true') where.featured = true

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ products })
  } catch (error) {
    console.error('Get products error:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}