import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const data = await request.json()
  const partner = await prisma.partner.update({
    where: { id: params.id },
    data,
  })
  return NextResponse.json({ partner })
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  await prisma.partner.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}