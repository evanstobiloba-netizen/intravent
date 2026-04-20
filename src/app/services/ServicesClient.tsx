'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Zap, Globe, Smartphone, Code, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

const services = [
  { id: 'ai', icon: Zap, title: 'AI Automation', shortDesc: 'Streamline business processes with AI', fullDesc: 'Our AI automation services help eliminate repetitive tasks, reduce errors, and free your team for high-value work.', features: ['AI Chatbots', 'Process Automation', 'Predictive Analytics'], color: 'accent-600' },
  { id: 'web', icon: Globe, title: 'Web Development', shortDesc: 'Modern, high-performance websites', fullDesc: 'We build stunning, fast websites tailored to your business goals.', features: ['Custom Websites', 'E-commerce', 'Web Apps'], color: 'accent-500' },
  { id: 'mobile', icon: Smartphone, title: 'Mobile App Development', shortDesc: 'Native & cross-platform apps', fullDesc: 'Transform ideas into powerful mobile applications.', features: ['iOS Development', 'Android', 'Cross-platform'], color: 'accent-700' },
  { id: 'software', icon: Code, title: 'Custom Software', shortDesc: 'Tailored solutions for your needs', fullDesc: 'We build custom software solutions designed specifically for your business processes.', features: ['Enterprise Software', 'CRM Solutions', 'API Development'], color: 'accent-800' },
]

export function ServicesClient() {
  const [active, setActive] = useState(services[0])

  return (
    <section className="py-20 lg:py-32 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl sm:text-6xl text-primary-900 mb-6">
            Our<span className="gradient-text">Services</span>
          </h1>
          <p className="text-primary-600 text-lg max-w-2xl mx-auto">
            Comprehensive technology solutions designed to transform your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Service List */}
          <div className="space-y-4">
            {services.map(s => (
              <button 
                key={s.id} 
                onClick={() => setActive(s)} 
                className={cn(
                  'w-full p-6 rounded-2xl text-left transition-all',
                  active.id === s.id 
                    ? 'bg-accent-50 border-2 border-accent-500' 
                    : 'glass-card hover:border-accent-300'
                )}
              >
                <div className="flex items-center gap-4">
                  <s.icon className={cn('w-6 h-6', `text-${s.color}`)} />
                  <div>
                    <h3 className="font-semibold text-lg text-primary-900">{s.title}</h3>
                    <p className="text-primary-500 text-sm">{s.shortDesc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Service Detail */}
          <div className="glass-card p-8 rounded-2xl lg:sticky lg:top-24 h-fit">
            <active.icon className={cn('w-10 h-10 mb-6', `text-${active.color}`)} />
            <h2 className="font-bold text-2xl text-primary-900 mb-4">{active.title}</h2>
            <p className="text-primary-600 mb-6">{active.fullDesc}</p>
            
            <div className="mb-6">
              <h4 className="font-semibold text-primary-900 mb-3">Key Features</h4>
              <div className="flex flex-wrap gap-2">
                {active.features.map(f => (
                  <span key={f} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            
            <Link 
              href={`/contact?service=${active.id}`} 
              className="btn-primary inline-flex items-center justify-center gap-2 w-full"
            >
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}