'use client'
import { useState, useEffect } from 'react'

type Partner = {
  id: string
  name: string
  logo: string
  website: string
}

const defaultPartners = [
  { id: '1', name: 'TechCorp', logo: '', website: '' },
  { id: '2', name: 'InnovateLabs', logo: '', website: '' },
  { id: '3', name: 'DigitalFirst', logo: '', website: '' },
  { id: '4', name: 'FutureTech', logo: '', website: '' },
  { id: '5', name: 'CloudNine', logo: '', website: '' },
]

export function PartnersSection() {
  const [partners, setPartners] = useState<Partner[]>([])

  useEffect(() => {
    fetch('/api/partners')
      .then(r => {
        if (!r.ok) throw new Error('Failed to fetch')
        return r.json()
      })
      .then(d => setPartners(d.partners || []))
      .catch(() => setPartners(defaultPartners))
  }, [])

  const displayPartners = partners.length > 0 ? partners : defaultPartners

  return (
    <section className="py-16 bg-bg-1 border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center text-sm text-tertiary">Trusted by innovative companies worldwide</p>
      </div>
      
      <div className="partner-track flex gap-16 items-center">
        {[...displayPartners, ...displayPartners, ...displayPartners].map((partner, i) => (
          <a 
            key={`${partner.id}-${i}`} 
            href={partner.website || '#'} 
            target={partner.website ? "_blank" : undefined}
            rel={partner.website ? "noopener noreferrer" : undefined}
            className="partner-logo flex-shrink-0 text-xl font-display font-semibold text-secondary hover:text-purple transition-colors"
          >
            {partner.logo ? (
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-12 w-auto grayscale hover:grayscale-0 transition-all" 
              />
            ) : partner.name}
          </a>
        ))}
      </div>

      <style jsx global>{`
        @keyframes partnerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .partner-track {
          animation: partnerScroll 15s linear infinite;
        }
        .partner-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}