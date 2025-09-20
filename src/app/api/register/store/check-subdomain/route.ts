import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { subdomain } = body

    if (!subdomain) {
      return NextResponse.json(
        { message: 'Subdomeniul este obligatoriu' },
        { status: 400 }
      )
    }

    // Validate subdomain format
    const subdomainRegex = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/
    if (!subdomainRegex.test(subdomain) || subdomain.length < 3 || subdomain.length > 50) {
      return NextResponse.json({
        available: false,
        message: 'Subdomeniul nu este valid'
      })
    }

    // Check if subdomain is already taken
    const existingStore = await prisma.store.findUnique({
      where: { subdomain }
    })

    if (existingStore) {
      return NextResponse.json({
        available: false,
        message: 'Acest subdomeniu este deja folosit'
      })
    }

    return NextResponse.json({
      available: true,
      message: 'Subdomeniul este disponibil'
    })

  } catch (error) {
    console.error('Subdomain check error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la verificarea subdomeniului' },
      { status: 500 }
    )
  }
}
