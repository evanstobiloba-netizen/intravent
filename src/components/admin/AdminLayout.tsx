'use client'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Users, FileText, Package, Settings, X, Menu, ArrowRight, Handshake } from 'lucide-react'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/leads', label: 'Leads', icon: Users },
  { href: '/admin/posts', label: 'Content', icon: FileText },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/partners', label: 'Partners', icon: Handshake },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') router.push('/admin/login')
  }, [status, router])

  if (status === 'loading') return (
    <div className="min-h-screen bg-bg-1 flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-purple border-t-transparent rounded-full animate-spin" />
    </div>
  )
  if (!session) return null

  return (
    <div className="min-h-screen bg-bg-1 flex">
      <aside className={cn(
        'fixed lg:static inset-y-0 left-0 z-40 bg-bg border-r border-border transition-all duration-200',
        open ? 'w-64' : 'w-0 lg:w-20'
      )}>
        <div className="flex flex-col h-full">
          <div className="px-4 h-16 flex items-center border-b border-border justify-between">
            <Link href="/admin" className="font-logo text-xl font-bold">
              <span className="text-foreground">INTRA</span><span className="text-gradient-brand">VENT</span>
            </Link>
            <button onClick={() => setOpen(false)} className="lg:hidden p-2 hover:bg-bg-1 rounded-lg">
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {nav.map(n => (
              <Link 
                key={n.href} 
                href={n.href} 
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  pathname === n.href 
                    ? 'bg-gradient-brand text-white' 
                    : 'text-secondary hover:bg-bg-2 hover:text-foreground'
                )}
              >
                <n.icon className="w-5 h-5 flex-shrink-0" />
                <span className={cn(!open && 'hidden lg:block')}>{n.label}</span>
              </Link>
            ))}
          </nav>
          <div className="p-4 border-t border-border">
            <Link 
              href="/api/auth/signout" 
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-secondary hover:bg-bg-2"
            >
              <span className={cn(!open && 'hidden lg:block')}>Logout</span>
            </Link>
          </div>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 bg-bg border-b border-border flex items-center justify-between px-4">
          <button onClick={() => setOpen(!open)} className="p-2 hover:bg-bg-1 rounded-lg">
            <Menu size={20} />
          </button>
          <Link href="/" className="text-sm text-secondary hover:text-foreground flex items-center gap-2">
            View Website <ArrowRight size={14} />
          </Link>
        </header>
        <main className="flex-1 p-4 lg:p-8">{children}</main>
      </div>
    </div>
  )
}