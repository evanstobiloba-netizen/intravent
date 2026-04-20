import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import Link from 'next/link'
import { ArrowRight, Sun, Battery, Check, Zap, Shield, TrendingUp } from 'lucide-react'

export const metadata: Metadata = { title: 'Solar Solutions' }

export default function SolarPage() {
  const services = [
    { icon: Sun, title: 'Solar Installation', features: ['Residential Systems', 'Commercial Systems', 'Grid Tie Systems'] },
    { icon: Battery, title: 'Energy Storage', features: ['Battery Systems', 'UPS Solutions', 'Power Backup'] },
  ]
  const benefits = [
    { icon: Zap, title: 'Reduce Energy Costs', desc: 'Cut electricity bills by up to 80%' },
    { icon: Shield, title: 'Reliable Power', desc: '24/7 power supply' },
    { icon: TrendingUp, title: 'Eco-Friendly', desc: 'Clean, renewable energy' },
  ]

  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <div className="pt-24">
        <section className="py-20 lg:py-32 text-center">
          <span className="label bg-gradient-brand text-white inline-block mb-4">
            Solar Energy Solutions
          </span>
          <h1 className="display-xl mb-6">
            Power Your Future<br />with<span className="text-gradient-brand"> Solar</span>
          </h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto mb-8">
            Professional solar installation and energy solutions for homes and businesses. 
            Reduce costs and ensure reliable power supply.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/contact?service=solar" className="btn btn-accent inline-flex gap-2">
              Get a Quote <ArrowRight size={20}/>
            </Link>
            <Link href="#services" className="btn btn-secondary inline-flex gap-2">
              Learn More
            </Link>
          </div>
        </section>

        <section className="py-20 bg-bg-1" id="services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6">
              {services.map(s => (
                <div key={s.title} className="bento-item">
                  <div className="w-14 h-14 rounded-xl bg-gradient-brand/10 flex items-center justify-center mb-6">
                    <s.icon className="w-7 h-7 text-purple" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-4">{s.title}</h3>
                  <ul className="space-y-2">
                    {s.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-secondary">
                        <Check className="w-4 h-4 text-purple" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              {benefits.map(b => (
                <div key={b.title} className="bento-item text-center">
                  <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center mx-auto mb-4">
                    <b.icon className="w-6 h-6 text-purple" />
                  </div>
                  <h3 className="font-display font-semibold mb-1">{b.title}</h3>
                  <p className="text-secondary text-sm">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-bg-1 text-center">
          <h2 className="display-md mb-4">Ready to Go Solar?</h2>
          <p className="text-secondary mb-8 max-w-md mx-auto">Get a free consultation and quote for your property.</p>
          <Link href="/contact?service=solar" className="btn btn-accent">
            Get Started <ArrowRight size={18} />
          </Link>
        </section>
      </div>
      <Footer />
    </main>
  )
}