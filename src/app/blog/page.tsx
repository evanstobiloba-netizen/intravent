import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import Link from 'next/link'
import { Clock } from 'lucide-react'

export const metadata: Metadata = { title: 'Blog' }

export default function BlogPage() {
  const posts = [
    { title: 'AI Automation Guide', category: 'AI', readTime: '8 min' },
    { title: 'Web Dev Trends 2024', category: 'Software', readTime: '5 min' },
    { title: 'Solar for Businesses', category: 'Solar', readTime: '6 min' },
    { title: 'Startup Growth', category: 'Business', readTime: '7 min' },
  ]
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <div className="pt-24">
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
            <span className="label bg-gradient-brand text-white mb-4 inline-flex">Blog</span>
            <h1 className="display-lg mb-6">
              Latest<span className="text-gradient-brand">Insights</span>
            </h1>
            <p className="text-secondary text-lg">Latest insights on technology & business</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {posts.map(p => (
              <Link key={p.title} href="/blog" className="bento-item group">
                <div className="flex items-center gap-2 text-xs text-tertiary mb-3">
                  <span>{p.category}</span>
                  <span>•</span>
                  <Clock className="w-3 h-3" />
                  <span>{p.readTime} read</span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-purple transition-colors">{p.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}