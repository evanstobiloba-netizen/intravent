import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { Users, FileText, TrendingUp, ArrowRight } from 'lucide-react'

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  const [leadsCount, newLeads, postsCount] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({ where: { status: 'NEW' } }),
    prisma.post.count(),
  ])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-bold text-3xl text-primary-900">Dashboard</h1>
        <p className="text-primary-500">Welcome back, {session.user.name}</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl">
          <Users className="w-6 h-6 text-accent-500 mb-4" />
          <p className="font-bold text-2xl text-primary-900">{leadsCount}</p>
          <p className="text-primary-500 text-sm">Total Leads</p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <Users className="w-6 h-6 text-orange-500 mb-4" />
          <p className="font-bold text-2xl text-primary-900">{newLeads}</p>
          <p className="text-primary-500 text-sm">New Leads</p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <FileText className="w-6 h-6 text-accent-500 mb-4" />
          <p className="font-bold text-2xl text-primary-900">{postsCount}</p>
          <p className="text-primary-500 text-sm">Posts</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link href="/admin/leads" className="glass-card p-6 rounded-xl flex items-center justify-between">
          <span className="text-primary-700">View all leads</span>
          <ArrowRight className="w-4 h-4 text-primary-500" />
        </Link>
        <Link href="/admin/posts" className="glass-card p-6 rounded-xl flex items-center justify-between">
          <span className="text-primary-700">Manage content</span>
          <ArrowRight className="w-4 h-4 text-primary-500" />
        </Link>
      </div>
    </div>
  )
}