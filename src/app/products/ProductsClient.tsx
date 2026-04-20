'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Search, Filter, Download, Eye, Star, Zap, Code, FileCode, GraduationCap, Headphones, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type Product = {
  id: string
  name: string
  slug: string
  description: string
  shortDesc: string | null
  price: number
  salePrice: number | null
  category: string
  features: string[]
  images: string[]
  status: string
  featured: boolean
  downloads: number
}

const categories = [
  { id: 'all', label: 'All Products', icon: Filter },
  { id: 'SOFTWARE', label: 'Software', icon: Code },
  { id: 'AI_TOOL', label: 'AI Tools', icon: Zap },
  { id: 'TEMPLATE', label: 'Templates', icon: FileCode },
  { id: 'COURSE', label: 'Courses', icon: GraduationCap },
  { id: 'CONSULTATION', label: 'Consultation', icon: Headphones },
]

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
}

export function ProductsClient() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  useEffect(() => {
    fetchProducts()
  }, [category])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (category !== 'all') params.set('category', category)
      const res = await fetch(`/api/products?${params}`)
      const data = await res.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error('Failed to fetch products:', error)
    }
    finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.description.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="py-20 lg:py-32">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center mb-8">
          <span className="label bg-gradient-brand text-white mb-4 inline-flex">Digital Products</span>
          <h1 className="display-lg mb-4">
            Premium tools to<br /><span className="text-gradient-brand">accelerate your growth</span>
          </h1>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Premium software, AI tools, templates, and resources to accelerate your business growth.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-3xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-tertiary" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-12"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  'btn btn-ghost whitespace-nowrap',
                  category === cat.id && 'btn-accent'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bento-item h-80 animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-secondary text-lg">No products found.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bento-item cursor-pointer group" onClick={() => setSelectedProduct(product)}>
                {/* Image */}
                <div className="aspect-video bg-bg-2 rounded-xl relative overflow-hidden mb-4">
                  {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-4xl font-display font-bold text-tertiary">{product.name[0]}</span>
                    </div>
                  )}
                  {product.featured && (
                    <span className="absolute top-3 left-3 label label-accent">
                      <Star className="w-3 h-3" /> Featured
                    </span>
                  )}
                  {product.salePrice && product.salePrice < product.price && (
                    <span className="absolute top-3 right-3 label bg-red-500 text-white">
                      SALE
                    </span>
                  )}
                </div>
                
                {/* Content */}
                <div>
                  <span className="text-xs text-tertiary uppercase tracking-wide">{product.category}</span>
                  <h3 className="font-display text-xl font-semibold mt-1 mb-2">{product.name}</h3>
                  <p className="text-secondary text-sm line-clamp-2 mb-4">{product.shortDesc || product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      {product.salePrice ? (
                        <div className="flex items-center gap-2">
                          <span className="font-display text-xl font-semibold text-gradient-brand">{formatPrice(product.salePrice)}</span>
                          <span className="text-sm text-tertiary line-through">{formatPrice(product.price)}</span>
                        </div>
                      ) : (
                        <span className="font-display text-xl font-semibold">{formatPrice(product.price)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedProduct(null)} />
          <div className="relative bg-bg rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 p-2 hover:bg-bg-1 rounded-lg z-10">
              <X className="w-5 h-5" />
            </button>
            
            <div className="aspect-video bg-bg-2 rounded-t-2xl">
              {selectedProduct.images?.[0] && (
                <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
              )}
            </div>
            
            <div className="p-6">
              <span className="text-xs text-tertiary uppercase">{selectedProduct.category}</span>
              <h2 className="font-display text-2xl mt-1">{selectedProduct.name}</h2>
              
              <div className="flex items-center gap-4 mt-4">
                {selectedProduct.salePrice ? (
                  <>
                    <span className="text-2xl font-display font-semibold text-gradient-brand">{formatPrice(selectedProduct.salePrice)}</span>
                    <span className="text-lg text-tertiary line-through">{formatPrice(selectedProduct.price)}</span>
                  </>
                ) : (
                  <span className="text-2xl font-display font-semibold">{formatPrice(selectedProduct.price)}</span>
                )}
              </div>
              
              <p className="text-secondary mt-4">{selectedProduct.description}</p>
              
              {selectedProduct.features?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-display font-semibold mb-3">Features</h4>
                  <ul className="space-y-2">
                    {selectedProduct.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-secondary">
                        <span className="w-2 h-2 rounded-full bg-gradient-brand" /> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="flex gap-3 mt-6">
                {selectedProduct.demoUrl && (
                  <a href={selectedProduct.demoUrl} target="_blank" className="btn btn-secondary flex-1">
                    <Eye className="w-4 h-4" /> View Demo
                  </a>
                )}
                <button className="btn btn-accent flex-1">
                  <Download className="w-4 h-4" /> Purchase
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 mt-20">
        <div className="bento-item p-12 text-center bg-gradient-brand text-white rounded-2xl">
          <h2 className="font-display text-3xl mb-4">Have a Product to Sell?</h2>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            Partner with us to reach thousands of customers. List your digital products on our platform.
          </p>
          <Link href="/contact" className="btn bg-white text-purple inline-flex">
            Contact Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}