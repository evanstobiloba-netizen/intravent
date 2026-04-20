import type { Metadata } from 'next'
import { Inter, Space_Grotesk, Syne } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers/Providers'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space',
})

const syne = Syne({ 
  subsets: ['latin'],
  variable: '--font-syne',
})

export const metadata: Metadata = {
  title: 'Intravent Technologies | AI-Powered Digital Solutions',
  description: 'We build AI-powered digital solutions that scale businesses.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${syne.variable} font-sans min-h-screen bg-bg-1 text-foreground antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}