import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { SubscriptionPlan } from '@/types'

// Stripe configuration (you'll need to install stripe and set up environment variables)
// import Stripe from 'stripe'
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: '2023-10-16',
// })

const PLAN_PRICES = {
  [SubscriptionPlan.BASIC]: 99,
  [SubscriptionPlan.PREMIUM]: 199,
  [SubscriptionPlan.ENTERPRISE]: 399
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { plan } = body

    // Validate plan
    if (!plan || !Object.values(SubscriptionPlan).includes(plan)) {
      return NextResponse.json(
        { message: 'Planul selectat nu este valid' },
        { status: 400 }
      )
    }

    const price = PLAN_PRICES[plan]

    // In a real implementation, you would:
    // 1. Create a Stripe customer
    // 2. Create a Stripe checkout session
    // 3. Return the checkout URL

    // For now, we'll simulate the checkout URL
    const checkoutUrl = `https://checkout.stripe.com/pay/cs_test_${Date.now()}`

    // Store payment data for later processing
    const paymentData = {
      plan,
      price,
      currency: 'EUR',
      checkoutUrl
    }

    return NextResponse.json({
      success: true,
      message: 'Sesiunea de plată a fost creată',
      checkoutUrl,
      data: paymentData
    })

    // Real Stripe implementation would look like this:
    /*
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: `${plan} Plan - Mall Online Romania`,
              description: `Abonament lunar pentru planul ${plan}`,
            },
            unit_amount: price * 100, // Stripe uses cents
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXTAUTH_URL}/register/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/register/payment`,
      metadata: {
        plan,
        registrationStep: 'payment'
      }
    })

    return NextResponse.json({
      success: true,
      checkoutUrl: session.url
    })
    */

  } catch (error) {
    console.error('Registration payment error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la procesarea plății' },
      { status: 500 }
    )
  }
}
