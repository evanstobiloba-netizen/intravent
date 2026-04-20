'use client'
import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const schema = z.object({
  title: z.string().min(5),
  slug: z.string().min(5),
  excerpt: z.string().optional(),
  content: z.string().min(50),
  category: z.string(),
  status: z.enum(['DRAFT', 'PUBLISHED']),
})

export default function NewPostPage() {
  const { data: session, status: authStatus } = useSession()
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { status: 'DRAFT', category: 'Business' } })

  if (authStatus === 'loading') return <div className="flex h-64 items-center justify-center"><div className="w-8 h-8 border-2 border-accent-blue border-t-transparent rounded-full animate-spin" /></div>
  if (authStatus === 'unauthenticated') { router.push('/admin/login'); return null }

  const onSubmit = async (data: any) => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/posts', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) })
      if (res.ok) router.push('/admin/posts')
    } catch (e) { console.error(e) }
    setSubmitting(false)
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center gap-4">
        <Link href="/admin/posts" className="p-2 rounded-lg hover:bg-white/5"><ArrowLeft className="w-5 h-5" /></Link>
        <h1 className="font-clash font-bold text-2xl">New Post</h1>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 rounded-xl space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-2">Title *</label><input {...register('title')} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white" /></div>
          <div><label className="block text-sm font-medium mb-2">Slug *</label><input {...register('slug')} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white" placeholder="post-url" /></div>
        </div>
        <div><label className="block text-sm font-medium mb-2">Excerpt</label><textarea {...register('excerpt')} rows={2} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white" /></div>
        <div className="grid md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-2">Category *</label><select {...register('category')} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"><option value="Business">Business</option><option value="AI">AI</option><option value="Software">Software</option><option value="Solar">Solar</option></select></div>
          <div><label className="block text-sm font-medium mb-2">Status *</label><select {...register('status')} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option></select></div>
        </div>
        <div><label className="block text-sm font-medium mb-2">Content *</label><textarea {...register('content')} rows={6} className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white" placeholder="Write your content here..." /></div>
        <button type="submit" disabled={submitting} className="flex items-center gap-2 bg-accent-blue text-white px-6 py-3 rounded-lg disabled:opacity-50">{submitting ? <><Loader2 className="w-5 h-5 animate-spin" />Saving...</> : 'Save Post'}</button>
      </form>
    </div>
  )
}