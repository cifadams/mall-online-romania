import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { StoreCategory } from '@/types'

// Floor assignment based on category
const getFloorByCategory = (category: StoreCategory): number => {
  const floorMap: Record<StoreCategory, number> = {
    [StoreCategory.IMBRACAMINTE_LUX]: 1,
    [StoreCategory.ELECTRONICE_TELEFOANE]: 2,
    [StoreCategory.INCALTAMINTE_GENTI]: 1,
    [StoreCategory.COSMETICE_PARFUMURI]: 1,
    [StoreCategory.CASA_DECORATIUNI]: 3,
    [StoreCategory.SPORT_TIMP_LIBER]: 4,
    [StoreCategory.JUCARII_COPII]: 5,
    [StoreCategory.ALIMENTE_BUTIC]: 0,
    [StoreCategory.FARMACIE_SANATATE]: 0,
    [StoreCategory.SERVICII]: 0,
    [StoreCategory.RESTAURANT_CAFE]: 0,
    [StoreCategory.ALTELE]: 0
  }
  
  return floorMap[category] || 0
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { storeName, description, category, subdomain, phone, email, website } = body

    // Validate required fields
    if (!storeName || !category || !subdomain) {
      return NextResponse.json(
        { message: 'Numele magazinului, categoria și subdomeniul sunt obligatorii' },
        { status: 400 }
      )
    }

    // Validate category
    if (!Object.values(StoreCategory).includes(category)) {
      return NextResponse.json(
        { message: 'Categoria selectată nu este validă' },
        { status: 400 }
      )
    }

    // Validate subdomain format
    const subdomainRegex = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/
    if (!subdomainRegex.test(subdomain) || subdomain.length < 3 || subdomain.length > 50) {
      return NextResponse.json(
        { message: 'Subdomeniul nu este valid' },
        { status: 400 }
      )
    }

    // Check if subdomain is available
    const existingStore = await prisma.store.findUnique({
      where: { subdomain }
    })

    if (existingStore) {
      return NextResponse.json(
        { message: 'Acest subdomeniu este deja folosit' },
        { status: 400 }
      )
    }

    // Validate email if provided
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { message: 'Email-ul magazinului nu este valid' },
        { status: 400 }
      )
    }

    // Validate website if provided
    if (website && !/^https?:\/\/.+/.test(website)) {
      return NextResponse.json(
        { message: 'Website-ul trebuie să înceapă cu http:// sau https://' },
        { status: 400 }
      )
    }

    // Get floor based on category
    const floor = getFloorByCategory(category)

    // Store store data
    const storeData = {
      storeName,
      description,
      category,
      subdomain,
      floor,
      phone,
      email,
      website
    }

    return NextResponse.json({
      success: true,
      message: 'Informațiile magazinului au fost salvate',
      data: storeData
    })

  } catch (error) {
    console.error('Registration store error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la procesarea cererii' },
      { status: 500 }
    )
  }
}
