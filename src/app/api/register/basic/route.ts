import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, firstName, lastName, companyName } = body

    // Validate required fields
    if (!email || !password || !firstName || !lastName || !companyName) {
      return NextResponse.json(
        { message: 'Toate câmpurile sunt obligatorii' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { message: 'Un cont cu acest email există deja' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Store basic registration data in session
    const basicData = {
      email,
      password: hashedPassword,
      firstName,
      lastName,
      companyName
    }

    // In a real app, you'd store this in a secure session or database
    // For now, we'll return success and expect the client to store it
    return NextResponse.json({
      success: true,
      message: 'Informațiile de bază au fost salvate',
      data: basicData
    })

  } catch (error) {
    console.error('Registration basic error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la procesarea cererii' },
      { status: 500 }
    )
  }
}
