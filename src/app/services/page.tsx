import Link from 'next/link'
import { ArrowRight, Zap, Globe, Smartphone, Code, Cloud, Database, Shield, Bot, Users, LineChart, Headphones, ChevronRight } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Intelligent automation powered by machine learning to streamline workflows and reduce manual tasks.',
    features: ['Workflow Automation', 'AI Chatbots', 'Predictive Analytics', 'Process Optimization'],
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, performant websites and web applications built with cutting-edge technologies.',
    features: ['Custom Websites', 'E-commerce', 'Web Apps', 'CMS Integration'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile experiences for iOS and Android.',
    features: ['iOS Development', 'Android Development', 'Cross-platform', 'App Store Optimization'],
  },
  {
    icon: Code,
    title: 'Custom Software',
    description: 'Tailored software solutions designed to meet your specific business requirements.',
    features: ['Enterprise Software', 'API Development', 'System Integration', 'Legacy Modernization'],
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern businesses.',
    features: ['Cloud Migration', 'AWS/Azure/GCP', 'DevOps', 'Infrastructure as Code'],
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets and data.',
    features: ['Security Audit', 'Penetration Testing', 'Compliance', '24/7 Monitoring'],
  },
  {
    icon: Database,
    title: 'Data Analytics',
    description: 'Transform your data into actionable insights with advanced analytics.',
    features: ['Data Visualization', 'Business Intelligence', 'ML Models', 'Reporting Dashboards'],
  },
  {
    icon: Headphones,
    title: 'Tech Consultation',
    description: 'Expert guidance to help you make informed technology decisions.',
    features: ['Technology Strategy', 'Technical Audit', 'Architecture Design', 'Team Training'],
  },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'We learn about your business, goals, and challenges.' },
  { step: '02', title: 'Strategy', desc: 'We develop a tailored roadmap and technical plan.' },
  { step: '03', title: 'Development', desc: 'Our experts build your solution with regular updates.' },
  { step: '04', title: 'Delivery', desc: 'We launch, test, and ensure everything runs smoothly.' },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      
      {/* Hero */}
      <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="label bg-gradient-brand text-white mb-6 inline-flex">Our Services</span>
          <h1 className="display-xl mb-6">
            Technology Solutions<br />
            <span className="text-gradient-brand">That Drive Growth</span>
          </h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto mb-10">
            From AI automation to custom software, we deliver cutting-edge solutions 
            that help businesses scale and succeed in the digital age.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="btn btn-accent px-8 py-3">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/case-studies" className="btn btn-secondary px-8 py-3">
              View Case Studies
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-bg-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <div key={service.title} className="bento-item group" style={{ animationDelay: `${i * 75}ms` }}>
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0 group-hover:bg-gradient-brand group-hover:text-white transition-colors">
                    <service.icon className="w-7 h-7 text-purple" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-secondary mb-4">{service.description}</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {service.features.map(feature => (
                        <li key={feature} className="flex items-center gap-2 text-sm text-secondary">
                          <span className="w-1 h-1 rounded-full bg-gradient-brand" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="label bg-gradient-brand text-white mb-4 inline-flex">Our Process</span>
            <h2 className="display-md mt-4">How we work</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <div key={p.step} className="text-center p-8">
                <div className="text-5xl font-display font-semibold text-gradient-brand mb-4">{p.step}</div>
                <h3 className="font-display text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-secondary">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="display-md mb-4">Ready to Get Started?</h2>
          <p className="text-secondary mb-8">Let's discuss your project and find the perfect solution.</p>
          <Link href="/contact" className="btn btn-accent px-8 py-3">
            Book a Consultation <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}