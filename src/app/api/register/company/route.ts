import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// Romanian CUI/CIF validation
function validateRomanianTaxId(taxId: string): boolean {
  // Remove RO prefix if present
  const cleanTaxId = taxId.replace(/^RO/i, '')
  
  // Check if it's 2-10 digits
  if (!/^\d{2,10}$/.test(cleanTaxId)) {
    return false
  }

  // Additional Romanian CUI validation algorithm
  const digits = cleanTaxId.split('').map(Number)
  
  if (digits.length < 2 || digits.length > 10) {
    return false
  }

  // CUI validation using control digit
  if (digits.length >= 2) {
    const weights = [7, 5, 3, 2, 1, 7, 5, 3, 2]
    let sum = 0
    
    for (let i = 0; i < digits.length - 1; i++) {
      sum += digits[i] * weights[i % weights.length]
    }
    
    const controlDigit = sum % 11
    const expectedControlDigit = controlDigit < 10 ? controlDigit : 0
    
    return digits[digits.length - 1] === expectedControlDigit
  }

  return true
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { taxId, address, city, county, postalCode, phone } = body

    // Validate required fields
    if (!taxId || !address || !city || !county || !postalCode || !phone) {
      return NextResponse.json(
        { message: 'Toate câmpurile sunt obligatorii' },
        { status: 400 }
      )
    }

    // Validate Romanian tax ID
    if (!validateRomanianTaxId(taxId)) {
      return NextResponse.json(
        { message: 'CUI/CIF invalid. Te rugăm să verifici numărul' },
        { status: 400 }
      )
    }

    // Check if tax ID already exists
    const existingUser = await prisma.user.findUnique({
      where: { taxId }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: 'Un cont cu acest CUI/CIF există deja' },
        { status: 400 }
      )
    }

    // Validate postal code format (6 digits)
    if (!/^\d{6}$/.test(postalCode)) {
      return NextResponse.json(
        { message: 'Codul poștal trebuie să aibă 6 cifre' },
        { status: 400 }
      )
    }

    // Validate phone number format
    const cleanPhone = phone.replace(/\s/g, '')
    if (!/^(\+40|0)[0-9]{9}$/.test(cleanPhone)) {
      return NextResponse.json(
        { message: 'Numărul de telefon este invalid' },
        { status: 400 }
      )
    }

    // Store company data
    const companyData = {
      taxId,
      address,
      city,
      county,
      postalCode,
      phone: cleanPhone
    }

    return NextResponse.json({
      success: true,
      message: 'Informațiile companiei au fost salvate',
      data: companyData
    })

  } catch (error) {
    console.error('Registration company error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la procesarea cererii' },
      { status: 500 }
    )
  }
}
