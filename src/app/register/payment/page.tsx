'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard, Shield, ArrowRight, ArrowLeft, Check } from 'lucide-react'
import { SubscriptionPlan } from '@/types'

const PLANS = {
  [SubscriptionPlan.BASIC]: { name: 'Basic', price: 99 },
  [SubscriptionPlan.PREMIUM]: { name: 'Premium', price: 199 },
  [SubscriptionPlan.ENTERPRISE]: { name: 'Enterprise', price: 399 }
}

export default function PaymentPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null)

  useEffect(() => {
    // Check if user has completed plan selection
    const planData = sessionStorage.getItem('registration_plan')
    if (!planData) {
      router.push('/register/plan')
    } else {
      const plan = JSON.parse(planData)
      setSelectedPlan(plan.plan)
    }
  }, [router])

  const handlePayment = async () => {
    if (!selectedPlan) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/register/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: selectedPlan }),
      })

      if (response.ok) {
        const data = await response.json()
        // Redirect to Stripe Checkout
        window.location.href = data.checkoutUrl
      } else {
        const error = await response.json()
        setErrors({ submit: error.message || 'A apărut o eroare' })
      }
    } catch (error) {
      setErrors({ submit: 'A apărut o eroare de conexiune' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleBack = () => {
    router.push('/register/plan')
  }

  if (!selectedPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Se încarcă...</p>
        </div>
      </div>
    )
  }

  const plan = PLANS[selectedPlan]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <CreditCard className="h-12 w-12 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Finalizează plata
            </h1>
            <p className="text-gray-600">
              Completează plata pentru a activa magazinul tău
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Informații de bază</span>
              </div>
              <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Companie</span>
              </div>
              <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Magazin</span>
              </div>
              <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Plan</span>
              </div>
              <div className="flex-1 h-0.5 bg-primary-600 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  5
                </div>
                <span className="ml-2 text-sm font-medium text-primary-600">Plată</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Payment Summary */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Rezumatul comenzii</h2>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{plan.name} Plan</h3>
                    <p className="text-sm text-gray-600">Abonament lunar</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">{plan.price}€</div>
                    <div className="text-sm text-gray-600">per lună</div>
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Perioada de probă</span>
                    <span className="text-green-600 font-medium">14 zile GRATUIT</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-gray-600">Prima plată</span>
                    <span className="text-gray-900 font-medium">După 14 zile</span>
                  </div>
                </div>
              </div>

              {/* Security Features */}
              <div className="bg-green-50 rounded-lg p-6 mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Shield className="h-5 w-5 text-green-600" />
                  <h3 className="font-semibold text-green-900">Plată securizată</h3>
                </div>
                <ul className="space-y-2 text-sm text-green-800">
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4" />
                    <span>Procesare securizată prin Stripe</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4" />
                    <span>Protecție PCI DSS</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4" />
                    <span>Anulare oricând</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check className="h-4 w-4" />
                    <span>Suport 24/7</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Payment Form */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Detalii de plată</h2>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
                <div className="flex items-center space-x-2 mb-2">
                  <CreditCard className="h-5 w-5 text-blue-600" />
                  <h3 className="font-semibold text-blue-900">Plată prin Stripe</h3>
                </div>
                <p className="text-sm text-blue-800">
                  Vei fi redirecționat către Stripe pentru a introduce detaliile cardului tău. 
                  Plățile sunt procesate în siguranță și nu stocăm informațiile cardului.
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Perioada de probă gratuită</div>
                    <div className="text-sm text-gray-600">14 zile pentru a testa toate funcționalitățile</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Anulare oricând</div>
                    <div className="text-sm text-gray-600">Fără taxe de anulare sau comisioane ascunse</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Check className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Setup gratuit</div>
                    <div className="text-sm text-gray-600">Echipa noastră te ajută să configurezi magazinul</div>
                  </div>
                </div>
              </div>

              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-red-600">{errors.submit}</p>
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={isLoading}
                className="w-full bg-primary-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5" />
                    <span>Plătește cu Stripe</span>
                  </>
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                Prin continuare, accepti{' '}
                <a href="/terms" className="text-primary-600 hover:underline">
                  Termenii și Condițiile
                </a>{' '}
                și{' '}
                <a href="/privacy" className="text-primary-600 hover:underline">
                  Politica de Confidențialitate
                </a>
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t">
            <button
              type="button"
              onClick={handleBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Înapoi la selectarea planului</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
