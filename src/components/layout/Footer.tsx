import Link from 'next/link'
import { Mail, MapPin, Instagram, Twitter, Linkedin, Github, ArrowRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-foreground text-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block font-logo text-xl font-bold tracking-tight mb-4">
              INTRA<span className="text-gradient-brand">VENT</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Building AI-powered digital solutions that scale businesses.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-bg-1 flex items-center justify-center hover:bg-bg-2 hover:text-foreground transition-colors">
                <Linkedin size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg-1 flex items-center justify-center hover:bg-bg-2 hover:text-foreground transition-colors">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg-1 flex items-center justify-center hover:bg-bg-2 hover:text-foreground transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-bg-1 flex items-center justify-center hover:bg-bg-2 hover:text-foreground transition-colors">
                <Github size={16} />
              </a>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-foreground transition-colors">AI Automation</Link></li>
              <li><Link href="/services" className="hover:text-foreground transition-colors">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-foreground transition-colors">Mobile Apps</Link></li>
              <li><Link href="/products" className="hover:text-foreground transition-colors">Digital Products</Link></li>
              <li><Link href="/solar" className="hover:text-foreground transition-colors">Solar Solutions</Link></li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-5">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
              <li><Link href="/case-studies" className="hover:text-foreground transition-colors">Case Studies</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-5">Get in Touch</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>hello@intravent.com</span>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 text-foreground hover:underline mt-2">
                Start a project <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-14 pt-8 border-t border-bg-1 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Intravent Technologies. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}