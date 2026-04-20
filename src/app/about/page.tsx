import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = { title: 'About Us' }

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <div className="pt-24">
        <section className="py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label bg-gradient-brand text-white mb-4 inline-flex">About Us</span>
              <h1 className="display-lg mb-6">
                Building the Future of<br /><span className="text-gradient-brand">African Tech</span>
              </h1>
              <p className="text-secondary text-lg mb-6">
                Intravent Technologies was founded with a simple vision: to bridge the gap between African talent and global technology opportunities.
              </p>
              <p className="text-secondary">
                We believe world-class technology solutions don't have to come from Silicon Valley. 
                By combining exceptional African talent with cutting-edge technologies, 
                we deliver results that compete globally—at competitive rates.
              </p>
            </div>
            <div className="aspect-square rounded-2xl bg-gradient-brand flex items-center justify-center">
              <span className="text-6xl font-display font-bold text-white">IV</span>
            </div>
          </div>
        </section>
        
        <section className="py-20 bg-bg-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="label bg-gradient-brand text-white mb-8 inline-flex">Our Team</span>
            <h2 className="display-md mb-12">Meet the Leadership</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[{name: 'Amb. Gbenga Dahunsi', role: 'Group Chairman'}, {name: 'Evans Olajiga', role: 'CEO & Co-founder'}, {name: 'Adedamola Adeniyi', role: 'Executive Director'}].map(m => (
                <div key={m.name} className="bento-item text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-brand flex items-center justify-center text-white font-display font-bold text-2xl mb-4">
                    {m.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="font-display font-semibold">{m.name}</h3>
                  <p className="text-secondary text-sm">{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}