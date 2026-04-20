'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Send, CheckCircle, Loader2, Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useSearchParams } from 'next/navigation'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  businessName: z.string().optional(),
  serviceInterest: z.enum(['TECH', 'SOLAR']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

export function ContactForm() {
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const searchParams = useSearchParams()
  const defaultService = searchParams.get('service') === 'solar' ? 'SOLAR' : 'TECH'

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { serviceInterest: defaultService }
  })

  const onSubmit = async (data: any) => {
    setSubmitting(true)
    try {
      await fetch('/api/leads', { 
        method: 'POST', 
        headers: {'Content-Type': 'application/json'}, 
        body: JSON.stringify(data) 
      })
      setSuccess(true)
      reset()
    } catch (e) { 
      console.error(e) 
    }
    setSubmitting(false)
  }

  if (success) return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto text-center glass-card p-12 rounded-2xl">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="font-bold text-2xl text-primary-900 mb-4">Message Sent Successfully!</h2>
        <p className="text-primary-600 mb-6">We typically respond within 24-48 hours. Check your email for confirmation.</p>
        <button 
          onClick={() => setSuccess(false)} 
          className="btn-primary"
        >
          Send Another Message
        </button>
      </div>
    </section>
  )

  return (
    <section className="py-20 lg:py-32 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-bold text-4xl sm:text-6xl text-primary-900 mb-6">
            Let&apos;s Talk About Your <span className="gradient-text">Project</span>
          </h1>
          <p className="text-primary-600 text-lg max-w-2xl mx-auto">
            Fill out the form below and we&apos;ll get back to you within 24-48 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-8 rounded-2xl space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2">Full Name *</label>
                  <input 
                    {...register('name')} 
                    className="w-full px-4 py-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-900 focus:border-accent-500 transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message as string}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2">Email Address *</label>
                  <input 
                    {...register('email')} 
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-900 focus:border-accent-500 transition-colors"
                    placeholder="john@company.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message as string}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2">Company Name</label>
                  <input 
                    {...register('businessName')} 
                    className="w-full px-4 py-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-900 focus:border-accent-500 transition-colors"
                    placeholder="Your Company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary-700 mb-2">Service Interest *</label>
                  <select 
                    {...register('serviceInterest')} 
                    className="w-full px-4 py-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-900 focus:border-accent-500 transition-colors"
                  >
                    <option value="TECH">Tech Services</option>
                    <option value="SOLAR">Solar Solutions</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary-700 mb-2">Your Message *</label>
                <textarea 
                  {...register('message')} 
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-primary-50 border border-primary-200 text-primary-900 focus:border-accent-500 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message as string}</p>}
              </div>

              <button 
                type="submit" 
                disabled={submitting} 
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-semibold text-lg text-primary-900 mb-6">Why Choose Intravent?</h3>
              <ul className="space-y-4">
                {['50+ tech experts with years of experience', '200+ successful projects delivered', '98% client satisfaction rate', 'End-to-end project support'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-primary-600">
                    <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <h3 className="font-semibold text-lg text-primary-900 mb-6">Contact Info</h3>
              <div className="space-y-4 text-primary-600">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent-500" />
                  <span>hello@intravent.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-accent-500" />
                  <span>+234 XXX XXX XXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent-500" />
                  <span>Lagos, Nigeria</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent-500" />
                  <span>Mon - Fri: 9AM - 6PM WAT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}