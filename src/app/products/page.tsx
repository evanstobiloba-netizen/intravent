import type { Metadata } from 'next'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ProductsClient } from './ProductsClient'

export const metadata: Metadata = { title: 'Digital Products' }

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-bg">
      <Header />
      <div className="pt-24"><ProductsClient /></div>
      <Footer />
    </main>
  )
}