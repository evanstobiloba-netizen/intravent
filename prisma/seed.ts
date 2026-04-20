import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hash = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({ 
    where: { email: 'admin@intravent.com' }, 
    update: {}, 
    create: { email: 'admin@intravent.com', password: hash, name: 'Admin', role: 'ADMIN' }
  })
  console.log('Admin: admin@intravent.com / admin123')

  // Create sample products
  const products = [
    {
      name: 'AI Lead Generator',
      slug: 'ai-lead-generator',
      description: 'Automate your lead generation with AI. Identify, qualify, and engage prospects using advanced machine learning algorithms.',
      shortDesc: 'Automated lead generation powered by AI',
      price: 99,
      salePrice: 79,
      category: 'AI_TOOL',
      features: ['Automated lead scoring', 'Email outreach', 'CRM integration', 'Analytics dashboard'],
      status: 'ACTIVE',
      featured: true,
    },
    {
      name: 'Business Dashboard Kit',
      slug: 'business-dashboard-kit',
      description: 'Premium React dashboard components for your business applications. Save 100+ hours of development time.',
      shortDesc: '50+ React dashboard components',
      price: 149,
      category: 'TEMPLATE',
      features: ['50+ Components', 'Dark mode ready', 'TypeScript', 'Figma files included'],
      status: 'ACTIVE',
      featured: true,
    },
    {
      name: 'E-commerce Starter Kit',
      slug: 'ecommerce-starter',
      description: 'Launch your online store in minutes. Complete with cart, checkout, and payment integration.',
      shortDesc: 'Launch your store in minutes',
      price: 79,
      category: 'TEMPLATE',
      features: ['Cart & Checkout', 'Payment integration', 'Admin panel', 'Mobile responsive'],
      status: 'ACTIVE',
    },
    {
      name: 'AI Content Writer Pro',
      slug: 'ai-content-writer',
      description: 'Generate high-quality blog posts, social media content, and marketing copy using AI.',
      shortDesc: 'AI-powered content generation',
      price: 49,
      category: 'AI_TOOL',
      features: ['Blog generation', 'Social media posts', 'SEO optimized', 'Multiple tones'],
      status: 'ACTIVE',
    },
    {
      name: 'Startup Growth Course',
      slug: 'startup-growth-course',
      description: 'Comprehensive course on scaling your startup from idea to exit. Learn from industry experts.',
      shortDesc: 'Scale your startup the right way',
      price: 299,
      salePrice: 199,
      category: 'COURSE',
      features: ['20+ video lessons', 'Templates & worksheets', 'Private community', 'Lifetime updates'],
      status: 'ACTIVE',
    },
    {
      name: '1-Hour Tech Consultation',
      slug: 'tech-consultation',
      description: 'One-on-one consultation with our tech experts. Get advice on Architecture, AI implementation, or product strategy.',
      shortDesc: 'Expert tech advice in 1 hour',
      price: 150,
      category: 'CONSULTATION',
      features: ['1-hour video call', 'Technical review', 'Action plan', 'Follow-up email'],
      status: 'ACTIVE',
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    })
  }
  console.log(`Created ${products.length} sample products`)

  // Create sample partners
  const partners = [
    { name: 'TechCorp', website: 'https://techcorp.example', category: 'Technology', order: 1 },
    { name: 'InnovateLabs', website: 'https://innovatelabs.example', category: 'Startup', order: 2 },
    { name: 'DigitalFirst', website: 'https://digitalfirst.example', category: 'Agency', order: 3 },
    { name: 'FutureTech', website: 'https://futuretech.example', category: 'Technology', order: 4 },
    { name: 'CloudNine', website: 'https://cloudnine.example', category: 'Cloud', order: 5 },
  ]

  for (const partner of partners) {
    await prisma.partner.upsert({
      where: { name: partner.name },
      update: {},
      create: partner,
    })
  }
  console.log(`Created ${partners.length} sample partners`)
  
  console.log('Seed completed!')
}

main().catch(console.error).finally(() => prisma.$disconnect())