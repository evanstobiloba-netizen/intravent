'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Plus, Search, Edit, Trash2, Eye, Star, ToggleLeft, ToggleRight, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

type Partner = {
  id: string
  name: string
  logo: string
  website: string
  category: string
  order: number
  isActive: boolean
  createdAt: string
}

export default function AdminPartnersPage() {
  const { data: session, status: authStatus } = useSession()
  const router = useRouter()
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null)
  const [formData, setFormData] = useState({ name: '', logo: '', website: '', category: '', order: 0 })

  useEffect(() => {
    if (authStatus === 'unauthenticated') router.push('/admin/login')
  }, [authStatus, router])

  useEffect(() => {
    fetchPartners()
  }, [])

  const fetchPartners = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/partners')
      const data = await res.json()
      setPartners(data.partners || [])
    } catch (error) {
      console.error('Failed to fetch partners:', error)
    }
    finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingPartner) {
        await fetch(`/api/partners/${editingPartner.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      } else {
        await fetch('/api/partners', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        })
      }
      setIsModalOpen(false)
      setEditingPartner(null)
      setFormData({ name: '', logo: '', website: '', category: '', order: 0 })
      fetchPartners()
    } catch (error) {
      console.error('Failed to save partner:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this partner?')) return
    try {
      await fetch(`/api/partners/${id}`, { method: 'DELETE' })
      fetchPartners()
    } catch (error) {
      console.error('Failed to delete partner:', error)
    }
  }

  const handleToggleActive = async (partner: Partner) => {
    try {
      await fetch(`/api/partners/${partner.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !partner.isActive }),
      })
      fetchPartners()
    } catch (error) {
      console.error('Failed to update partner:', error)
    }
  }

  const filteredPartners = partners.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const openEditModal = (partner?: Partner) => {
    if (partner) {
      setEditingPartner(partner)
      setFormData({ name: partner.name, logo: partner.logo || '', website: partner.website || '', category: partner.category || '', order: partner.order })
    } else {
      setEditingPartner(null)
      setFormData({ name: '', logo: '', website: '', category: '', order: 0 })
    }
    setIsModalOpen(true)
  }

  if (authStatus === 'loading') return (
    <div className="flex h-64 items-center justify-center">
      <div className="w-8 h-8 border-2 border-purple border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-display text-2xl font-semibold">Partners</h1>
        <button onClick={() => openEditModal()} className="btn btn-accent">
          <Plus size={16} /> Add Partner
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-tertiary" />
        <input
          type="text"
          placeholder="Search partners..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-12"
        />
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bento-item h-32 animate-pulse" />
          ))}
        </div>
      ) : filteredPartners.length === 0 ? (
        <div className="bento-item p-12 text-center">
          <p className="text-secondary">No partners found.</p>
          <button onClick={() => openEditModal()} className="btn btn-accent mt-4">Add your first partner</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPartners.map(partner => (
            <div key={partner.id} className={cn('bento-item', !partner.isActive && 'opacity-50')}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name} className="w-12 h-12 object-contain" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-gradient-brand flex items-center justify-center text-white font-display font-bold">
                      {partner.name[0]}
                    </div>
                  )}
                  <div>
                    <h3 className="font-display font-semibold">{partner.name}</h3>
                    {partner.website && (
                      <a href={partner.website} target="_blank" rel="noopener noreferrer" className="text-xs text-purple flex items-center gap-1 hover:underline">
                        <ExternalLink size={10} /> Website
                      </a>
                    )}
                  </div>
                </div>
                <button onClick={() => handleToggleActive(partner)} className="p-2 hover:bg-bg-2 rounded-lg">
                  {partner.isActive ? <ToggleRight className="w-5 h-5 text-purple" /> : <ToggleLeft className="w-5 h-5 text-tertiary" />}
                </button>
              </div>
              <div className="flex gap-2 mt-4 pt-3 border-t border-border">
                <button onClick={() => openEditModal(partner)} className="btn btn-ghost flex-1 text-sm py-2">
                  <Edit size={14} /> Edit
                </button>
                <button onClick={() => handleDelete(partner.id)} className="btn btn-ghost flex-1 text-sm py-2 text-red-500 hover:bg-red-50">
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-bg rounded-2xl max-w-lg w-full p-6 animate-scale-in">
            <h2 className="font-display text-xl font-semibold mb-4">{editingPartner ? 'Edit Partner' : 'Add Partner'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Logo URL</label>
                <input
                  type="url"
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  className="input"
                  placeholder="https://example.com/logo.png"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Website URL</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="input"
                  placeholder="https://example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="input"
                  placeholder="e.g., Tech, Finance, Retail"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Display Order</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                  className="input"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary flex-1">Cancel</button>
                <button type="submit" className="btn btn-accent flex-1">{editingPartner ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}