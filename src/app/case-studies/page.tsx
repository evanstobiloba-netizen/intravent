import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import Link from 'next/link'
import { ArrowRight, Clock, User } from 'lucide-react'

export const metadata: Metadata = { title: 'Case Studies' }

export default function CaseStudiesPage() {
  const cases = [
    { title: 'Wellcrest Health', category: 'Tech', result: '70% Traffic Growth' },
    { title: 'KIPS Media', category: 'Tech', result: '3x Lead Generation' },
    { title: 'Agriktechnical', category: 'Tech', result: '50% Yield Increase' },
  ]
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <div className="pt-24">
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
            <span className="label bg-gradient-brand text-white mb-4 inline-flex">Our Work</span>
            <h1 className="display-lg mb-6">
              Case<span className="text-gradient-brand">Studies</span>
            </h1>
            <p className="text-secondary text-lg">Results we've delivered for our clients</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-6">
            {cases.map(c => (
              <div key={c.title} className="bento-item overflow-hidden">
                <div className="aspect-video bg-gradient-brand mb-4" />
                <div className="p-6 pt-0">
                  <span className="text-xs text-tertiary uppercase tracking-wide">{c.category}</span>
                  <h3 className="font-display text-xl font-semibold mt-1 mb-2">{c.title}</h3>
                  <p className="text-gradient-brand font-semibold">{c.result}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}