import { NextRequest, NextResponse } from 'next/server'
import { SubscriptionPlan } from '@/types'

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

    // Store plan data
    const planData = {
      plan,
      price,
      currency: 'EUR'
    }

    return NextResponse.json({
      success: true,
      message: 'Planul a fost selectat',
      data: planData
    })

  } catch (error) {
    console.error('Registration plan error:', error)
    return NextResponse.json(
      { message: 'A apărut o eroare la procesarea cererii' },
      { status: 500 }
    )
  }
}
