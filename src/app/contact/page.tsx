'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone, Send, Check } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    category: 'tech',
    budget: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        category: formData.category,
        budget: formData.budget,
        message: formData.message,
      }),
    })

    if (res.ok) {
      setIsSubmitted(true)
    }
    setIsSubmitting(false)
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-bg">
        <Header />
        <section className="pt-28 pb-20">
          <div className="max-w-xl mx-auto px-4 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="display-md mb-4">Thank You!</h1>
            <p className="text-secondary mb-8">
              We've received your inquiry and will get back to you within 24 hours.
            </p>
            <Link href="/" className="btn btn-accent">
              Back to Home
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-bg">
      <Header />
      
      {/* Hero */}
      <section className="relative pt-28 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Info */}
            <div>
              <span className="label bg-gradient-brand text-white mb-6 inline-flex">Get in Touch</span>
              <h1 className="display-xl mb-6">
                Let's Start a<br />
                <span className="text-gradient-brand">Conversation</span>
              </h1>
              <p className="text-lg text-secondary mb-10">
                Have a project in mind? We'd love to hear about it. Tell us about your goals 
                and we'll get back to you with a tailored solution.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-purple" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">Visit Us</h3>
                    <p className="text-secondary text-sm">Lagos, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-purple" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">Email Us</h3>
                    <p className="text-secondary text-sm">hello@intravent.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-brand/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-purple" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">Call Us</h3>
                    <p className="text-secondary text-sm">+234 XXX XXX XXXX</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="card-modern p-8 lg:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      required
                      className="input"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      required
                      className="input"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Your company"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Category</label>
                    <select
                      className="input"
                      value={formData.category}
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="tech">Tech Services</option>
                      <option value="solar">Solar Solutions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select
                    className="input"
                    value={formData.budget}
                    onChange={e => setFormData({ ...formData, budget: e.target.value })}
                  >
                    <option value="">Select budget</option>
                    <option value="small">$1k - $5k</option>
                    <option value="medium">$5k - $20k</option>
                    <option value="large">$20k - $50k</option>
                    <option value="enterprise">$50k+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Details</label>
                  <textarea
                    required
                    rows={5}
                    className="input resize-none"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-accent w-full py-3.5"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  {!isSubmitting && <Send size={18} />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}