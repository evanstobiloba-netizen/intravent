'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Post = { id: string; title: string; slug: string; category: string; status: string; createdAt: string }

export default function AdminPostsPage() {
  const { data: session, status: authStatus } = useSession()
  const router = useRouter()
  const [posts, setPosts] = useState<Post[]>([])
  const [filter, setFilter] = useState<'ALL' | 'DRAFT' | 'PUBLISHED'>('ALL')

  useEffect(() => {
    if (authStatus === 'unauthenticated') router.push('/admin/login')
  }, [authStatus, router])

  useEffect(() => {
    fetch(`/api/posts${filter !== 'ALL' ? `?status=${filter}` : ''}`).then(r => r.json()).then(d => setPosts(d.posts || []))
  }, [filter])

  const toggleStatus = async (id: string, status: string) => {
    await fetch(`/api/posts/${id}`, { method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ status }) })
    setPosts(posts.map(p => p.id === id ? { ...p, status } : p))
  }

  if (authStatus === 'loading') return <div className="flex h-64 items-center justify-center"><div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center"><h1 className="font-clash font-bold text-2xl">Content</h1><Link href="/admin/posts/new" className="flex items-center gap-2 bg-accent-blue text-white px-4 py-2 rounded-lg text-sm"><Plus className="w-4 h-4" />New Post</Link></div>
      <div className="flex gap-2">
        {(['ALL', 'DRAFT', 'PUBLISHED'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn('px-4 py-2 rounded-lg text-sm', filter === f ? 'bg-accent-blue text-white' : 'bg-white/5 text-gray-400')}>{f === 'ALL' ? 'All' : f === 'DRAFT' ? 'Drafts' : 'Published'}</button>
        ))}
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-white/5"><th className="text-left p-4 text-sm text-gray-400">Title</th><th className="text-left p-4 text-sm text-gray-400">Category</th><th className="text-left p-4 text-sm text-gray-400">Status</th><th className="text-left p-4 text-sm text-gray-400">Date</th></tr></thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4"><p className="font-medium">{p.title}</p><p className="text-sm text-gray-500">/{p.slug}</p></td>
                <td className="p-4"><span className="px-2 py-1 rounded-full text-xs bg-accent-purple/20 text-accent-purple">{p.category}</span></td>
                <td className="p-4"><button onClick={() => toggleStatus(p.id, p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED')} className={cn('px-2 py-1 rounded text-xs', p.status === 'PUBLISHED' ? 'text-green-500' : 'text-gray-500')}>{p.status}</button></td>
                <td className="p-4 text-sm text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}