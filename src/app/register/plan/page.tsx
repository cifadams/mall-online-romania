'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Star, Zap, Building, ArrowRight, ArrowLeft } from 'lucide-react'
import { SubscriptionPlan } from '@/types'

const PLANS = [
  {
    id: SubscriptionPlan.BASIC,
    name: 'Basic',
    price: 99,
    currency: 'RON',
    period: 'lună',
    description: 'Perfect pentru magazine mici și începători',
    icon: Star,
    features: [
      'Până la 50 de produse',
      '1 magazin online',
      'Suport email în română',
      'Statistici de bază',
      'Integrare plăți securizată',
      'SSL securizat',
      'Template-uri responsive',
      '14 zile perioadă de probă'
    ],
    popular: false,
    color: 'blue'
  },
  {
    id: SubscriptionPlan.PREMIUM,
    name: 'Premium',
    price: 199,
    currency: 'RON',
    period: 'lună',
    description: 'Ideal pentru magazine în creștere',
    icon: Zap,
    features: [
      'Până la 1,000 de produse',
      '3 magazine online',
      'Suport priorititar în română',
      'Statistici avansate',
      'Marketing tools integrate',
      'API acces complet',
      'Backup automat zilnic',
      'Integrare eFACTURA ANAF',
      'Analytics Google integrat',
      '14 zile perioadă de probă'
    ],
    popular: true,
    color: 'purple'
  },
  {
    id: SubscriptionPlan.ENTERPRISE,
    name: 'Enterprise',
    price: 399,
    currency: 'RON',
    period: 'lună',
    description: 'Pentru magazine mari și corporații',
    icon: Building,
    features: [
      'Produse nelimitate',
      'Magazine nelimitate',
      'Suport dedicat 24/7 în română',
      'Analytics personalizate',
      'White-label complet',
      'API complet cu documentație',
      'Backup premium cu redundanță',
      'Integrare ANAF completă',
      'Manager dedicat',
      'Integrări custom',
      '14 zile perioadă de probă'
    ],
    popular: false,
    color: 'gold'
  }
]

export default function PlanPage() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(SubscriptionPlan.PREMIUM)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    // Check if user has completed store registration
    const storeData = sessionStorage.getItem('registration_store')
    if (!storeData) {
      router.push('/register/store')
    }
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    setIsLoading(true)
    try {
      const response = await fetch('/api/register/plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: selectedPlan }),
      })

      if (response.ok) {
        router.push('/register/payment')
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
    router.push('/register/store')
  }

  const getPlanColor = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          bg: 'bg-blue-50',
          border: 'border-blue-200',
          text: 'text-blue-600',
          button: 'bg-blue-600 hover:bg-blue-700'
        }
      case 'purple':
        return {
          bg: 'bg-purple-50',
          border: 'border-purple-200',
          text: 'text-purple-600',
          button: 'bg-purple-600 hover:bg-purple-700'
        }
      case 'gold':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          text: 'text-yellow-600',
          button: 'bg-yellow-600 hover:bg-yellow-700'
        }
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-600',
          button: 'bg-gray-600 hover:bg-gray-700'
        }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Alege planul tău
            </h1>
            <p className="text-gray-600">
              Selectează planul care se potrivește cel mai bine nevoilor magazinului tău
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
              <div className="flex-1 h-0.5 bg-primary-600 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  4
                </div>
                <span className="ml-2 text-sm font-medium text-primary-600">Plan</span>
              </div>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {PLANS.map((plan) => {
              const colors = getPlanColor(plan.color)
              const isSelected = selectedPlan === plan.id
              const IconComponent = plan.icon

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl border-2 p-8 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary-500 shadow-lg scale-105'
                      : 'border-gray-200 hover:border-gray-300'
                  } ${plan.popular ? 'ring-2 ring-primary-200' : ''}`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Cel mai popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${colors.bg} mb-4`}>
                      <IconComponent className={`h-8 w-8 ${colors.text}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600"> {plan.currency}/{plan.period}</span>
              </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
                      isSelected
                        ? 'bg-primary-600 hover:bg-primary-700'
                        : colors.button
                    }`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedPlan(plan.id)
                    }}
                  >
                    {isSelected ? 'Selectat' : 'Selectează'}
                  </button>
                </div>
              )
            })}
          </div>

          {/* Selected Plan Summary */}
          {selectedPlan && (
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Rezumatul planului selectat</h3>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">
                    {PLANS.find(p => p.id === selectedPlan)?.name} Plan
                  </div>
                  <div className="text-sm text-gray-600">
                    {PLANS.find(p => p.id === selectedPlan)?.description}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-gray-900">
                    {PLANS.find(p => p.id === selectedPlan)?.price} {PLANS.find(p => p.id === selectedPlan)?.currency}
                  </div>
                  <div className="text-sm text-gray-600">
                    per {PLANS.find(p => p.id === selectedPlan)?.period}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Benefits */}
          <div className="bg-primary-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-primary-900 mb-4">Beneficii incluse în toate planurile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary-600" />
                <span className="text-primary-800">Setup gratuit și migrare date</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary-600" />
                <span className="text-primary-800">Suport tehnic în română</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary-600" />
                <span className="text-primary-800">Actualizări gratuite</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary-600" />
                <span className="text-primary-800">Anulare oricând</span>
              </div>
            </div>
          </div>

          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-red-600">{errors.submit}</p>
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={handleBack}
              className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Înapoi</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="flex-1 bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Continuă la plată</span>
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
