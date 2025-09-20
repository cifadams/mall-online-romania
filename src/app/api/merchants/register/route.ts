import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

// Romanian business validation schema
const registrationSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  businessName: z.string().min(3),
  cui: z.string().min(2).max(10).regex(/^[0-9]+$/),
  vatNumber: z.string().optional(),
  address: z.string().min(5),
  city: z.string().min(2),
  county: z.string().min(2),
  postalCode: z.string().length(6).regex(/^[0-9]{6}$/),
  website: z.string().url().optional().or(z.literal('')),
  description: z.string().max(500).optional(),
  acceptTerms: z.boolean().refine(val => val === true),
  acceptPrivacy: z.boolean().refine(val => val === true),
})

// Romanian CUI validation function
function validateCUI(cui: string): boolean {
  // Basic CUI validation - in production, you would call ANAF API
  if (cui.length < 2 || cui.length > 10) return false
  if (!/^[0-9]+$/.test(cui)) return false
  
  // Additional validation logic can be added here
  // For now, we'll accept any numeric CUI
  return true
}

// Generate subdomain from business name
function generateSubdomain(businessName: string): string {
  return businessName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 30)
}

// Check if subdomain is available
async function isSubdomainAvailable(subdomain: string): Promise<boolean> {
  const existingMerchant = await prisma.merchant.findUnique({
    where: { subdomain }
  })
  return !existingMerchant
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate input data
    const validatedData = registrationSchema.parse(body)
    
    // Validate CUI
    if (!validateCUI(validatedData.cui)) {
      return NextResponse.json(
        { success: false, message: 'CUI-ul nu este valid' },
        { status: 400 }
      )
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email }
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'Adresa de email este deja înregistrată' },
        { status: 400 }
      )
    }

    // Check if CUI already exists
    const existingMerchant = await prisma.merchant.findUnique({
      where: { cui: validatedData.cui }
    })

    if (existingMerchant) {
      return NextResponse.json(
        { success: false, message: 'CUI-ul este deja înregistrat' },
        { status: 400 }
      )
    }

    // Generate unique subdomain
    let baseSubdomain = generateSubdomain(validatedData.businessName)
    let subdomain = baseSubdomain
    let counter = 1

    while (!(await isSubdomainAvailable(subdomain))) {
      subdomain = `${baseSubdomain}-${counter}`
      counter++
    }

    // Create user account
    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        name: `${validatedData.firstName} ${validatedData.lastName}`,
        role: 'MERCHANT',
        emailVerified: null, // Will be verified via email
      }
    })

    // Create merchant profile
    const merchant = await prisma.merchant.create({
      data: {
        userId: user.id,
        businessName: validatedData.businessName,
        cui: validatedData.cui,
        vatNumber: validatedData.vatNumber || null,
        address: validatedData.address,
        city: validatedData.city,
        county: validatedData.county,
        postalCode: validatedData.postalCode,
        phone: validatedData.phone,
        website: validatedData.website || null,
        description: validatedData.description || null,
        subdomain,
        category: 'general', // Default category, will be updated during onboarding
        floor: 1, // Default floor, will be updated during onboarding
        plan: 'BASIC',
        status: 'PENDING',
        isVerified: false,
      }
    })

    // TODO: Send verification email
    // await sendVerificationEmail(user.email, user.id)

    // TODO: Send notification to admin about new merchant registration
    // await notifyAdminNewMerchant(merchant)

    return NextResponse.json({
      success: true,
      message: 'Înregistrarea a fost trimisă cu succes. Vei primi un email de confirmare.',
      data: {
        merchantId: merchant.id,
        subdomain: merchant.subdomain,
        status: merchant.status
      }
    })

  } catch (error) {
    console.error('Merchant registration error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Datele introduse nu sunt valide',
          errors: error.errors 
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'A apărut o eroare la înregistrare' },
      { status: 500 }
    )
  }
}


