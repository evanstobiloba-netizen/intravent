'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Eye, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

type Lead = { id: string; name: string; email: string; serviceInterest: 'TECH' | 'SOLAR'; status: string; createdAt: string }

export default function AdminLeadsPage() {
  const { data: session, status: authStatus } = useSession()
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [filter, setFilter] = useState<'ALL' | 'TECH' | 'SOLAR'>('ALL')

  useEffect(() => {
    if (authStatus === 'unauthenticated') router.push('/admin/login')
  }, [authStatus, router])

  useEffect(() => {
    fetch(`/api/leads${filter !== 'ALL' ? `?division=${filter}` : ''}`).then(r => r.json()).then(d => setLeads(d.leads || []))
  }, [filter])

  const updateStatus = async (id: string, status: string) => {
    await fetch(`/api/leads/${id}`, { method: 'PATCH', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ status }) })
    setLeads(leads.map(l => l.id === id ? { ...l, status } : l))
  }

  const statusColors = { NEW: 'bg-blue-500/20 text-blue-500', CONTACTED: 'bg-yellow-500/20 text-yellow-500', CLOSED_WON: 'bg-green-500/20 text-green-500', CLOSED_LOST: 'bg-red-500/20 text-red-500' }

  if (authStatus === 'loading') return <div className="flex h-64 items-center justify-center"><div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center"><h1 className="font-clash font-bold text-2xl">Leads</h1></div>
      <div className="flex gap-2">
        {(['ALL', 'TECH', 'SOLAR'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={cn('px-4 py-2 rounded-lg text-sm', filter === f ? 'bg-accent-blue text-white' : 'bg-white/5 text-gray-400')}>{f === 'ALL' ? 'All' : f}</button>
        ))}
      </div>
      <div className="glass-card rounded-xl overflow-hidden">
        <table className="w-full">
          <thead><tr className="border-b border-white/5"><th className="text-left p-4 text-sm text-gray-400">Name</th><th className="text-left p-4 text-sm text-gray-400">Service</th><th className="text-left p-4 text-sm text-gray-400">Status</th><th className="text-left p-4 text-sm text-gray-400">Date</th></tr></thead>
          <tbody>
            {leads.map(l => (
              <tr key={l.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-4"><p className="font-medium">{l.name}</p><p className="text-sm text-gray-500">{l.email}</p></td>
                <td className="p-4"><span className={cn('px-2 py-1 rounded-full text-xs', l.serviceInterest === 'TECH' ? 'bg-accent-blue/20 text-accent-blue' : 'bg-green-500/20 text-green-500')}>{l.serviceInterest}</span></td>
                <td className="p-4">
                  <select value={l.status} onChange={e => updateStatus(l.id, e.target.value)} className={cn('px-2 py-1 rounded text-xs bg-transparent', statusColors[l.status as keyof typeof statusColors])}>
                    <option value="NEW">New</option><option value="CONTACTED">Contacted</option><option value="CLOSED_WON">Won</option><option value="CLOSED_LOST">Lost</option>
                  </select>
                </td>
                <td className="p-4 text-sm text-gray-400">{new Date(l.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}