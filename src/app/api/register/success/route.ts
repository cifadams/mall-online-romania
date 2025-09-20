import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json(
        { success: false, message: 'Session ID lipsă' },
        { status: 400 }
      )
    }

    // In a real implementation, you would:
    // 1. Verify the Stripe session
    // 2. Retrieve the customer and subscription details
    // 3. Create the user, store, and subscription in the database

    // For now, we'll simulate the success response with realistic data
    const mockStoreData = {
      id: 'store_' + Date.now(),
      storeName: 'Magazinul Meu',
      subdomain: 'magazinul-meu',
      category: 'IMBRACAMINTE_LUX',
      floor: 1,
      email: 'contact@magazin.ro',
      credentials: {
        username: 'admin',
        password: 'TempPass123!',
        storeUrl: 'https://magazinul-meu.mallonlineromania.ro'
      }
    }

    return NextResponse.json({
      success: true,
      store: mockStoreData
    })

    // Real implementation would look like this:
    /*
    // Verify Stripe session
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    
    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { success: false, message: 'Plata nu a fost finalizată' },
        { status: 400 }
      )
    }

    // Get registration data from session metadata or database
    const registrationData = await getRegistrationData(session.metadata.registrationId)
    
    // Create user
    const user = await prisma.user.create({
      data: {
        email: registrationData.basic.email,
        password: registrationData.basic.password,
        firstName: registrationData.basic.firstName,
        lastName: registrationData.basic.lastName,
        companyName: registrationData.basic.companyName,
        taxId: registrationData.company.taxId,
        address: registrationData.company.address,
        city: registrationData.company.city,
        county: registrationData.company.county,
        postalCode: registrationData.company.postalCode,
        phone: registrationData.company.phone,
        isActive: true,
        isVerified: true
      }
    })

    // Create store
    const store = await prisma.store.create({
      data: {
        subdomain: registrationData.store.subdomain,
        storeName: registrationData.store.storeName,
        description: registrationData.store.description,
        category: registrationData.store.category,
        floor: registrationData.store.floor,
        phone: registrationData.store.phone,
        email: registrationData.store.email,
        website: registrationData.store.website,
        isActive: true,
        isVerified: true,
        userId: user.id
      }
    })

    // Create subscription
    const subscription = await prisma.subscription.create({
      data: {
        stripeId: session.subscription as string,
        stripeCustomerId: session.customer as string,
        plan: registrationData.plan.plan,
        status: 'ACTIVE',
        priceId: session.metadata.priceId,
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        userId: user.id
      }
    })

    // Send welcome email
    await sendWelcomeEmail(user.email, store)

    return NextResponse.json({
      success: true,
      store: {
        id: store.id,
        storeName: store.storeName,
        subdomain: store.subdomain,
        category: store.category,
        floor: store.floor,
        email: store.email
      }
    })
    */

  } catch (error) {
    console.error('Registration success error:', error)
    return NextResponse.json(
      { success: false, message: 'A apărut o eroare la procesarea înregistrării' },
      { status: 500 }
    )
  }
}
