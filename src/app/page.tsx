import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Zap, Globe, Smartphone, Code, Sun, Battery, Building2, TrendingUp, Users2, Star, Check, ChevronRight, MessageCircle, Mail, MapPin, Phone, Instagram, Twitter, Linkedin, Github, Bot, Cloud, Shield } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { PartnersSection } from '@/components/home/PartnersSection'
import { AnimatedCounter } from '@/components/home/AnimatedCounter'

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/case-studies', label: 'Work' },
  { href: '/solar', label: 'Solar' },
  { href: '/about', label: 'About' },
]

const stats = [
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 50, suffix: '+', label: 'Tech Experts' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
]

const services = [
  { icon: Zap, title: 'AI Automation', desc: 'Intelligent automation to streamline workflows', href: '/services' },
  { icon: Globe, title: 'Web Development', desc: 'Modern, performant websites', href: '/services' },
  { icon: Smartphone, title: 'Mobile Apps', desc: 'Native iOS & Android', href: '/services' },
  { icon: Code, title: 'Custom Software', desc: 'Enterprise solutions', href: '/services' },
]

const products = [
  { icon: Zap, title: 'AI Tools', desc: 'Smart automation', href: '/products' },
  { icon: Code, title: 'Templates', desc: 'Ready-to-use', href: '/products' },
  { icon: TrendingUp, title: 'Courses', desc: 'Learn & grow', href: '/products' },
  { icon: Users2, title: 'Consultation', desc: 'Expert guidance', href: '/products' },
]

const whyUs = [
  { icon: Building2, title: 'Enterprise-Grade', desc: 'Solutions built for scale and security.' },
  { icon: TrendingUp, title: 'Proven Results', desc: '200+ successful projects delivered.' },
  { icon: Users2, title: 'Expert Team', desc: 'Dedicated professionals with years of experience.' },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      
      {/* Hero */}
      <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-mesh opacity-60" />
        
        {/* Blur orbs */}
        <div className="absolute top-1/4 left-[10%] w-48 h-48 lg:w-72 lg:h-72 bg-purple-500/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-[10%] w-40 h-40 lg:w-64 lg:h-64 bg-blue-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '0.5s' }} />
        
        {/* Tech floating elements */}
        <div className="absolute top-36 right-[20%] text-4xl lg:text-5xl opacity-20 animate-float hidden lg:block">🤖</div>
        <div className="absolute bottom-36 left-[18%] text-4xl lg:text-5xl opacity-20 animate-float hidden lg:block" style={{ animationDelay: '1s' }}>💡</div>
        <div className="absolute top-[15%] right-[30%] text-3xl lg:text-4xl opacity-15 animate-float hidden lg:block" style={{ animationDelay: '0.5s' }}>⚡</div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Badge */}
          <div className="animate-fade-in-up flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-brand/10 border border-purple/20 text-sm text-purple">
              <span className="w-2 h-2 rounded-full bg-gradient-brand animate-pulse" />
              Trusted by 200+ businesses worldwide
            </span>
          </div>
          
          {/* Headline */}
          <h1 className="animate-fade-in-up delay-75 display-xl text-center mb-6">
            We Build AI-Powered<br />
            <span className="text-gradient-brand">Digital Solutions</span><br />
            <span className="text-tertiary">That Scale Business</span>
          </h1>
          
          {/* Subheadline */}
          <p className="animate-fade-in-up delay-150 text-center text-lg text-secondary max-w-2xl mx-auto mb-10">
            Transform your business with cutting-edge AI automation, custom software, 
            and premium digital products. Join the companies already scaling with us.
          </p>
          
          {/* CTAs */}
          <div className="animate-fade-in-up delay-225 flex flex-col sm:flex-row gap-3 justify-center mb-16">
            <Link href="/contact" className="btn btn-primary px-8 py-3 text-base">
              Book a Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/products" className="btn btn-secondary px-8 py-3 text-base">
              Browse Products
            </Link>
          </div>
          
          {/* Stats */}
          <div className="animate-fade-in-up delay-300 flex justify-center gap-12 pt-8 border-t border-border">
            {stats.map(({ value, suffix, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-display font-semibold text-gradient-brand">
                  <AnimatedCounter end={value} suffix={suffix} />
                </div>
                <div className="text-sm text-secondary">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <PartnersSection />

      {/* Services - Bento Grid */}
      <section className="py-24 bg-bg-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="label bg-gradient-brand text-white mb-4">Our Services</span>
              <h2 className="display-md mt-4">Technology solutions<br />tailored to your business</h2>
            </div>
            <Link href="/services" className="btn btn-ghost">
              View all services <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="bento-grid">
            {services.map((s, i) => (
              <Link key={s.title} href={s.href} className="bento-item group relative overflow-hidden" style={{ animationDelay: `${i * 75}ms` }}>
                <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-gradient-brand/10 blur-2xl" />
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand/20 flex items-center justify-center mb-6 group-hover:bg-gradient-brand group-hover:text-white transition-colors">
                  <s.icon className="w-7 h-7 text-purple" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-secondary text-sm">{s.desc}</p>
              </Link>
            ))}
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <Link href="/solar" className="bento-item group flex items-center gap-6 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-emerald-500/20 blur-2xl" />
              <div className="w-14 h-14 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0 relative z-10">
                <Sun className="w-7 h-7 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold mb-1">Solar Installation</h3>
                <p className="text-secondary text-sm">Professional solar solutions</p>
              </div>
              <ChevronRight className="w-5 h-5 text-secondary group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/solar" className="bento-item group flex items-center gap-6 relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-cyan-500/20 blur-2xl" />
              <div className="w-14 h-14 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0 relative z-10">
                <Battery className="w-7 h-7 text-purple" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold mb-1">Energy Storage</h3>
                <p className="text-secondary text-sm">Complete energy solutions</p>
              </div>
              <ChevronRight className="w-5 h-5 text-secondary group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Digital Products */}
      <section className="py-24 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="label bg-gradient-brand text-white mb-4">Digital Products</span>
              <h2 className="display-md mt-4">Premium tools to<br />accelerate your growth</h2>
            </div>
            <Link href="/products" className="btn btn-ghost">
              View all products <ChevronRight size={16} />
            </Link>
          </div>
          
          <div className="bento-grid">
            {products.map((p, i) => (
              <Link key={p.title} href="/products" className="bento-item group" style={{ animationDelay: `${i * 75}ms` }}>
                <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center mb-6 group-hover:bg-gradient-brand group-hover:text-white transition-colors">
                  <p.icon className="w-6 h-6 text-purple" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-secondary text-sm">{p.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-24 bg-gradient-brand text-white relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12">
            <span className="label bg-white/20 text-white mb-4 inline-flex">Why Choose Us</span>
            <h2 className="display-md mt-4 text-white">Built different.<br />Built better.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {whyUs.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">{title}</h3>
                <p className="text-white/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-bg-1 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-brand/5 rounded-full blur-3xl" />
        
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="display-md mb-4">Ready to Transform<br />Your Business?</h2>
          <p className="text-secondary mb-8 max-w-md mx-auto">Let's discuss how we can help you achieve your goals with cutting-edge technology.</p>
          <Link href="/contact" className="btn btn-accent px-8 py-3">
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}