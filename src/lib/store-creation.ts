import { prisma } from '@/lib/prisma'
import { User, Store, StoreCategory } from '@prisma/client'
import { generateInvoiceForSubscription } from './efactura'

interface StoreCreationData {
  user: User
  storeName: string
  description?: string
  category: StoreCategory
  subdomain: string
  floor: number
  phone?: string
  email?: string
  website?: string
}

interface StoreTemplate {
  name: string
  description: string
  products: Array<{
    name: string
    description: string
    price: number
    images: string[]
    category: string
  }>
  settings: {
    theme: string
    colors: {
      primary: string
      secondary: string
    }
    layout: string
  }
}

const STORE_TEMPLATES: Record<StoreCategory, StoreTemplate> = {
  [StoreCategory.IMBRACAMINTE_LUX]: {
    name: 'Template Îmbrăcăminte Lux',
    description: 'Template elegant pentru magazine de modă de lux',
    products: [
      {
        name: 'Bluză de vară elegantă',
        description: 'Bluză din mătase naturală, perfectă pentru ocazii speciale',
        price: 299.99,
        images: ['/templates/clothing/blouse1.jpg', '/templates/clothing/blouse2.jpg'],
        category: 'Bluze'
      },
      {
        name: 'Pantaloni skinny premium',
        description: 'Pantaloni skinny din material premium, croială perfectă',
        price: 399.99,
        images: ['/templates/clothing/pants1.jpg', '/templates/clothing/pants2.jpg'],
        category: 'Pantaloni'
      },
      {
        name: 'Rochi de seară',
        description: 'Rochi elegantă pentru evenimente speciale',
        price: 599.99,
        images: ['/templates/clothing/dress1.jpg', '/templates/clothing/dress2.jpg'],
        category: 'Rochii'
      }
    ],
    settings: {
      theme: 'luxury',
      colors: {
        primary: '#8B5CF6',
        secondary: '#F3F4F6'
      },
      layout: 'elegant'
    }
  },
  [StoreCategory.ELECTRONICE_TELEFOANE]: {
    name: 'Template Electronice & Tech',
    description: 'Template modern pentru magazine de electronice',
    products: [
      {
        name: 'Smartphone premium',
        description: 'Telefon inteligent cu cameră profesională și performanțe excelente',
        price: 2999.99,
        images: ['/templates/electronics/phone1.jpg', '/templates/electronics/phone2.jpg'],
        category: 'Telefoane'
      },
      {
        name: 'Laptop gaming',
        description: 'Laptop pentru gaming cu procesor puternic și placă video dedicată',
        price: 4999.99,
        images: ['/templates/electronics/laptop1.jpg', '/templates/electronics/laptop2.jpg'],
        category: 'Laptopuri'
      },
      {
        name: 'Căști wireless',
        description: 'Căști wireless cu cancelare activă a zgomotului',
        price: 599.99,
        images: ['/templates/electronics/headphones1.jpg', '/templates/electronics/headphones2.jpg'],
        category: 'Accesorii'
      }
    ],
    settings: {
      theme: 'tech',
      colors: {
        primary: '#3B82F6',
        secondary: '#1E293B'
      },
      layout: 'modern'
    }
  },
  [StoreCategory.SPORT_TIMP_LIBER]: {
    name: 'Template Sport & Outdoor',
    description: 'Template energic pentru magazine sportive',
    products: [
      {
        name: 'Adidași de alergare',
        description: 'Adidași confortabili pentru alergare cu tehnologie avansată',
        price: 499.99,
        images: ['/templates/sport/shoes1.jpg', '/templates/sport/shoes2.jpg'],
        category: 'Încălțăminte'
      },
      {
        name: 'Tricou sport',
        description: 'Tricou din material tehnic, respirabil și ușor',
        price: 89.99,
        images: ['/templates/sport/shirt1.jpg', '/templates/sport/shirt2.jpg'],
        category: 'Îmbrăcăminte'
      },
      {
        name: 'Geantă de sport',
        description: 'Geantă spațioasă pentru echipamente sportive',
        price: 199.99,
        images: ['/templates/sport/bag1.jpg', '/templates/sport/bag2.jpg'],
        category: 'Accesorii'
      }
    ],
    settings: {
      theme: 'sport',
      colors: {
        primary: '#10B981',
        secondary: '#F0FDF4'
      },
      layout: 'energetic'
    }
  },
  [StoreCategory.CASA_DECORATIUNI]: {
    name: 'Template Casă & Decorațiuni',
    description: 'Template cald și primitor pentru magazine de casă',
    products: [
      {
        name: 'Canapea modernă',
        description: 'Canapea confortabilă cu design modern și materiale de calitate',
        price: 1999.99,
        images: ['/templates/home/sofa1.jpg', '/templates/home/sofa2.jpg'],
        category: 'Mobilă'
      },
      {
        name: 'Lampă de birou',
        description: 'Lampă LED cu design minimalist și funcții inteligente',
        price: 299.99,
        images: ['/templates/home/lamp1.jpg', '/templates/home/lamp2.jpg'],
        category: 'Iluminat'
      },
      {
        name: 'Tablou decorativ',
        description: 'Tablou modern pentru decorarea pereților',
        price: 149.99,
        images: ['/templates/home/painting1.jpg', '/templates/home/painting2.jpg'],
        category: 'Decorațiuni'
      }
    ],
    settings: {
      theme: 'home',
      colors: {
        primary: '#F59E0B',
        secondary: '#FEF3C7'
      },
      layout: 'cozy'
    }
  },
  // Add more templates for other categories...
  [StoreCategory.INCALTAMINTE_GENTI]: {
    name: 'Template Încălțăminte & Genți',
    description: 'Template elegant pentru încălțăminte și genți',
    products: [],
    settings: {
      theme: 'shoes',
      colors: {
        primary: '#7C3AED',
        secondary: '#F3F4F6'
      },
      layout: 'elegant'
    }
  },
  [StoreCategory.COSMETICE_PARFUMURI]: {
    name: 'Template Cosmetice & Parfumuri',
    description: 'Template frumos pentru cosmetice și parfumuri',
    products: [],
    settings: {
      theme: 'beauty',
      colors: {
        primary: '#EC4899',
        secondary: '#FDF2F8'
      },
      layout: 'beautiful'
    }
  },
  [StoreCategory.JUCARII_COPII]: {
    name: 'Template Jucării & Copii',
    description: 'Template colorat și prietenos pentru jucării',
    products: [],
    settings: {
      theme: 'toys',
      colors: {
        primary: '#F59E0B',
        secondary: '#FEF3C7'
      },
      layout: 'playful'
    }
  },
  [StoreCategory.ALIMENTE_BUTIC]: {
    name: 'Template Alimente & Butic',
    description: 'Template cald pentru alimente și produse locale',
    products: [],
    settings: {
      theme: 'food',
      colors: {
        primary: '#16A34A',
        secondary: '#F0FDF4'
      },
      layout: 'warm'
    }
  },
  [StoreCategory.FARMACIE_SANATATE]: {
    name: 'Template Farmacie & Sănătate',
    description: 'Template curat și profesional pentru farmacie',
    products: [],
    settings: {
      theme: 'pharmacy',
      colors: {
        primary: '#0EA5E9',
        secondary: '#F0F9FF'
      },
      layout: 'clean'
    }
  },
  [StoreCategory.SERVICII]: {
    name: 'Template Servicii',
    description: 'Template profesional pentru servicii',
    products: [],
    settings: {
      theme: 'services',
      colors: {
        primary: '#6B7280',
        secondary: '#F9FAFB'
      },
      layout: 'professional'
    }
  },
  [StoreCategory.RESTAURANT_CAFE]: {
    name: 'Template Restaurant & Cafe',
    description: 'Template cald pentru restaurante și cafenele',
    products: [],
    settings: {
      theme: 'restaurant',
      colors: {
        primary: '#DC2626',
        secondary: '#FEF2F2'
      },
      layout: 'warm'
    }
  },
  [StoreCategory.ALTELE]: {
    name: 'Template General',
    description: 'Template versatil pentru orice tip de magazin',
    products: [],
    settings: {
      theme: 'general',
      colors: {
        primary: '#6366F1',
        secondary: '#F8FAFC'
      },
      layout: 'versatile'
    }
  }
}

export async function createStoreWithTemplate(data: StoreCreationData): Promise<Store> {
  const template = STORE_TEMPLATES[data.category]
  
  // Create the store
  const store = await prisma.store.create({
    data: {
      subdomain: data.subdomain,
      storeName: data.storeName,
      description: data.description || template.description,
      category: data.category,
      floor: data.floor,
      isActive: true,
      isVerified: true,
      phone: data.phone,
      email: data.email,
      website: data.website,
      userId: data.user.id,
      // Store template settings as JSON
      socialMedia: {
        theme: template.settings.theme,
        colors: template.settings.colors,
        layout: template.settings.layout
      }
    }
  })

  // Create sample products from template
  for (const productData of template.products) {
    await prisma.product.create({
      data: {
        name: productData.name,
        description: productData.description,
        price: productData.price,
        images: productData.images,
        isActive: true,
        isDigital: false,
        stock: Math.floor(Math.random() * 50) + 10, // Random stock between 10-60
        lowStockThreshold: 5,
        storeId: store.id,
        attributes: {
          category: productData.category,
          template: 'sample'
        }
      }
    })
  }

  return store
}

export async function generateStoreCredentials(userId: string): Promise<{
  username: string
  password: string
  storeUrl: string
}> {
  // Generate admin credentials
  const username = 'admin'
  const password = generateRandomPassword()
  
  // Get store info
  const store = await prisma.store.findFirst({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  })

  if (!store) {
    throw new Error('Store not found')
  }

  const storeUrl = `https://${store.subdomain}.mallonlineromania.ro`

  return {
    username,
    password,
    storeUrl
  }
}

function generateRandomPassword(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  let password = ''
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

export async function sendWelcomeEmail(
  user: User,
  store: Store,
  credentials: { username: string; password: string; storeUrl: string }
): Promise<void> {
  // In a real implementation, you would send an email here
  // For now, we'll just log the email content
  
  const emailContent = {
    to: user.email,
    subject: 'Bine ai venit la Mall Online România!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3B82F6;">Bine ai venit la Mall Online România!</h1>
        
        <p>Salut ${user.firstName},</p>
        
        <p>Felicitări! Magazinul tău <strong>${store.storeName}</strong> a fost creat cu succes și este acum activ.</p>
        
        <div style="background: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>Detaliile magazinului tău:</h3>
          <ul>
            <li><strong>Nume:</strong> ${store.storeName}</li>
            <li><strong>URL:</strong> <a href="${credentials.storeUrl}">${credentials.storeUrl}</a></li>
            <li><strong>Categorie:</strong> ${store.category}</li>
            <li><strong>Etaj:</strong> ${store.floor}</li>
          </ul>
        </div>
        
        <div style="background: #FEF3C7; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>Credențialele de administrare:</h3>
          <ul>
            <li><strong>Username:</strong> ${credentials.username}</li>
            <li><strong>Password:</strong> ${credentials.password}</li>
          </ul>
          <p style="color: #D97706; font-size: 14px;">
            ⚠️ Te rugăm să schimbi parola după prima autentificare.
          </p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3>Următorii pași:</h3>
          <ol>
            <li>Accesează dashboard-ul la <a href="${credentials.storeUrl}/admin">${credentials.storeUrl}/admin</a></li>
            <li>Configurează detaliile magazinului</li>
            <li>Adaugă produsele tale</li>
            <li>Configurează metodele de plată</li>
            <li>Începe să vinzi!</li>
          </ol>
        </div>
        
        <p>Dacă ai întrebări, echipa noastră de suport este aici să te ajute.</p>
        
        <p>Succes cu magazinul tău!</p>
        <p>Echipa Mall Online România</p>
      </div>
    `
  }

  console.log('Welcome email would be sent:', emailContent)
  
  // In production, you would use a service like SendGrid, Mailgun, or AWS SES
  // await sendEmail(emailContent)
}

export async function completeStoreCreation(
  userId: string,
  subscriptionId: string
): Promise<{
  store: Store
  credentials: { username: string; password: string; storeUrl: string }
}> {
  // Get user and subscription data
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { stores: true }
  })

  if (!user) {
    throw new Error('User not found')
  }

  const subscription = await prisma.subscription.findUnique({
    where: { id: subscriptionId }
  })

  if (!subscription) {
    throw new Error('Subscription not found')
  }

  // Get the latest store (should be the one just created)
  const store = user.stores[user.stores.length - 1]
  
  if (!store) {
    throw new Error('Store not found')
  }

  // Generate credentials
  const credentials = await generateStoreCredentials(userId)

  // Send welcome email
  await sendWelcomeEmail(user, store, credentials)

  // Generate invoice for eFACTURA
  try {
    const invoiceData = await generateInvoiceForSubscription(subscription, user)
    
    await prisma.invoice.create({
      data: {
        invoiceId: invoiceData.invoiceId,
        xml: invoiceData.xml,
        status: 'GENERATED',
        amount: invoiceData.amount,
        taxAmount: invoiceData.taxAmount,
        currency: 'RON',
        issueDate: new Date(),
        userId: user.id
      }
    })
  } catch (error) {
    console.error('Error generating invoice:', error)
    // Don't fail the store creation if invoice generation fails
  }

  return {
    store,
    credentials
  }
}


