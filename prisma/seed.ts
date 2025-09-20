import { PrismaClient, Role, Plan, Status, SubscriptionStatus } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create categories for each floor
  const categories = [
    // Floor 1 - Fashion & Beauty
    { name: 'Îmbrăcăminte Femei', slug: 'imbracaminte-femei', floor: 1, description: 'Haine și accesorii pentru femei' },
    { name: 'Îmbrăcăminte Bărbați', slug: 'imbracaminte-barbati', floor: 1, description: 'Haine și accesorii pentru bărbați' },
    { name: 'Încălțăminte', slug: 'incaltaminte', floor: 1, description: 'Încălțăminte pentru toate vârstele' },
    { name: 'Genți & Accesorii', slug: 'genti-accesorii', floor: 1, description: 'Genți, curele și accesorii de modă' },
    { name: 'Ceasuri & Bijuterii', slug: 'ceasuri-bijuterii', floor: 1, description: 'Ceasuri, bijuterii și accesorii de lux' },
    { name: 'Cosmetice & Parfumuri', slug: 'cosmetice-parfumuri', floor: 1, description: 'Cosmetice, parfumuri și produse de îngrijire' },

    // Floor 2 - Electronics & Tech
    { name: 'Telefoane & Tablete', slug: 'telefoane-tablete', floor: 2, description: 'Smartphone-uri, tablete și accesorii' },
    { name: 'Laptopuri & PC', slug: 'laptopuri-pc', floor: 2, description: 'Laptopuri, calculatoare și componente' },
    { name: 'Electronice Casă', slug: 'electronice-casa', floor: 2, description: 'Electrocasnice și electronice pentru casă' },
    { name: 'Gaming & Console', slug: 'gaming-console', floor: 2, description: 'Console de jocuri, jocuri și accesorii gaming' },
    { name: 'Camere & Foto', slug: 'camere-foto', floor: 2, description: 'Camere foto, video și accesorii' },
    { name: 'Accesorii Tech', slug: 'accesorii-tech', floor: 2, description: 'Accesorii pentru dispozitive electronice' },

    // Floor 3 - Home & Living
    { name: 'Mobilier Casă', slug: 'mobilier-casa', floor: 3, description: 'Mobilă pentru toate camerele casei' },
    { name: 'Decorațiuni', slug: 'decoratiuni', floor: 3, description: 'Decorațiuni și obiecte de artă' },
    { name: 'Grădină & Terasă', slug: 'gradina-terasa', floor: 3, description: 'Mobilă și accesorii pentru grădină' },
    { name: 'Bucătărie & Electrocasnice', slug: 'bucatarie-electrocasnice', floor: 3, description: 'Electrocasnice și accesorii pentru bucătărie' },
    { name: 'Textile Casă', slug: 'textile-casa', floor: 3, description: 'Textile pentru casă și dormitor' },
    { name: 'Iluminat', slug: 'iluminat', floor: 3, description: 'Lămpi și sisteme de iluminat' },

    // Floor 4 - Health, Sports & Auto
    { name: 'Sport & Fitness', slug: 'sport-fitness', floor: 4, description: 'Echipamente sportive și fitness' },
    { name: 'Sănătate & Wellness', slug: 'sanatate-wellness', floor: 4, description: 'Produse pentru sănătate și wellness' },
    { name: 'Auto & Moto', slug: 'auto-moto', floor: 4, description: 'Accesorii și piese pentru auto și moto' },
    { name: 'Scule & Grădinărit', slug: 'scule-gradinarit', floor: 4, description: 'Scule și echipamente pentru grădinărit' },
    { name: 'Camping & Outdoor', slug: 'camping-outdoor', floor: 4, description: 'Echipamente pentru camping și activități outdoor' },
    { name: 'Animale de Companie', slug: 'animale-companie', floor: 4, description: 'Produse pentru animale de companie' },

    // Floor 5 - Kids, Books & Specialty
    { name: 'Copii & Bebeluși', slug: 'copii-bebelusi', floor: 5, description: 'Produse pentru copii și bebeluși' },
    { name: 'Jucării & Jocuri', slug: 'jucarii-jocuri', floor: 5, description: 'Jucării, jocuri și activități pentru copii' },
    { name: 'Cărți & Muzică', slug: 'carti-muzica', floor: 5, description: 'Cărți, muzică și media' },
    { name: 'Hobby & Colecții', slug: 'hobby-colectii', floor: 5, description: 'Hobby-uri și obiecte de colecție' },
    { name: 'Servicii Profesionale', slug: 'servicii-profesionale', floor: 5, description: 'Servicii profesionale și consultanță' },
    { name: 'Altele', slug: 'altele', floor: 5, description: 'Alte produse și servicii' },
  ]

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    })
  }

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@mallonlineromania.ro' },
    update: {},
    create: {
      email: 'admin@mallonlineromania.ro',
      name: 'Admin Mall Online România',
      role: Role.ADMIN,
      emailVerified: new Date(),
    },
  })

  // Create sample merchants
  const merchants = [
    {
      email: 'contact@zara.ro',
      name: 'Zara România',
      businessName: 'Zara România SRL',
      cui: 'RO12345678',
      address: 'Strada Calea Victoriei 12',
      city: 'București',
      county: 'București',
      postalCode: '010061',
      phone: '+40 21 123 4567',
      subdomain: 'zara-bucuresti',
      category: 'imbracaminte-femei',
      floor: 1,
      plan: Plan.PREMIUM,
      status: Status.APPROVED,
    },
    {
      email: 'info@mediagalaxy.ro',
      name: 'Media Galaxy',
      businessName: 'Media Galaxy România SRL',
      cui: 'RO87654321',
      address: 'Bulevardul Magheru 28-30',
      city: 'București',
      county: 'București',
      postalCode: '010325',
      phone: '+40 21 234 5678',
      subdomain: 'media-galaxy',
      category: 'telefoane-tablete',
      floor: 2,
      plan: Plan.ENTERPRISE,
      status: Status.APPROVED,
    },
    {
      email: 'hello@nike.ro',
      name: 'Nike Store',
      businessName: 'Nike România SRL',
      cui: 'RO11223344',
      address: 'Strada Lipscani 55',
      city: 'București',
      county: 'București',
      postalCode: '030031',
      phone: '+40 21 345 6789',
      subdomain: 'nike-store',
      category: 'sport-fitness',
      floor: 4,
      plan: Plan.PREMIUM,
      status: Status.APPROVED,
    },
  ]

  for (const merchantData of merchants) {
    const user = await prisma.user.upsert({
      where: { email: merchantData.email },
      update: {},
      create: {
        email: merchantData.email,
        name: merchantData.name,
        role: Role.MERCHANT,
        emailVerified: new Date(),
      },
    })

    const merchant = await prisma.merchant.upsert({
      where: { cui: merchantData.cui },
      update: {},
      create: {
        userId: user.id,
        businessName: merchantData.businessName,
        cui: merchantData.cui,
        address: merchantData.address,
        city: merchantData.city,
        county: merchantData.county,
        postalCode: merchantData.postalCode,
        phone: merchantData.phone,
        subdomain: merchantData.subdomain,
        category: merchantData.category,
        floor: merchantData.floor,
        plan: merchantData.plan,
        status: merchantData.status,
        isVerified: true,
      },
    })

    // Create store for merchant
    await prisma.store.upsert({
      where: { merchantId: merchant.id },
      update: {},
      create: {
        merchantId: merchant.id,
        name: merchantData.businessName,
        description: `Magazinul oficial ${merchantData.businessName} pe Mall Online România`,
        isActive: true,
        theme: {
          primaryColor: '#3B82F6',
          secondaryColor: '#F3F4F6',
          fontFamily: 'Inter',
        },
        settings: {
          currency: 'RON',
          language: 'ro',
          timezone: 'Europe/Bucharest',
        },
      },
    })

    // Create subscription for merchant
    await prisma.subscription.upsert({
      where: { merchantId: merchant.id },
      update: {},
      create: {
        merchantId: merchant.id,
        stripeSubscriptionId: `sub_${merchant.id}`,
        plan: merchantData.plan,
        status: SubscriptionStatus.ACTIVE,
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      },
    })
  }

  // Create sample products
  const stores = await prisma.store.findMany()
  
  for (const store of stores) {
    const sampleProducts = [
      {
        name: 'Produs Premium 1',
        description: 'Descrierea produsului premium cu caracteristici excelente',
        price: 299.99,
        sku: `SKU-${store.id}-001`,
        inventory: 50,
        images: ['/images/products/sample1.jpg'],
        category: 'general',
        tags: ['premium', 'calitate'],
      },
      {
        name: 'Produs Standard 2',
        description: 'Produs standard cu preț accesibil și calitate bună',
        price: 149.99,
        sku: `SKU-${store.id}-002`,
        inventory: 100,
        images: ['/images/products/sample2.jpg'],
        category: 'general',
        tags: ['standard', 'accesibil'],
      },
      {
        name: 'Produs de Lux 3',
        description: 'Produs de lux pentru clienții pretențioși',
        price: 599.99,
        sku: `SKU-${store.id}-003`,
        inventory: 25,
        images: ['/images/products/sample3.jpg'],
        category: 'lux',
        tags: ['lux', 'exclusiv'],
      },
    ]

    for (const productData of sampleProducts) {
      await prisma.product.create({
        data: {
          ...productData,
          storeId: store.id,
        },
      })
    }
  }

  // Create sample promotions
  const promotions = [
    {
      name: 'Black Friday 2024',
      description: 'Reduceri de până la 70% la toate produsele',
      type: 'percentage',
      value: 70,
      minOrder: 100,
      maxUses: 1000,
      startsAt: new Date('2024-11-24'),
      endsAt: new Date('2024-11-30'),
    },
    {
      name: 'Livrare Gratuită',
      description: 'Livrare gratuită pentru comenzi peste 200 RON',
      type: 'free_shipping',
      value: 0,
      minOrder: 200,
      maxUses: null,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
    },
  ]

  for (const promotion of promotions) {
    await prisma.promotion.create({
      data: promotion,
    })
  }

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })