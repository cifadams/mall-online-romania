'use client'

import { Check, Star, Zap, Building } from 'lucide-react'
import { SubscriptionPlan } from '@/types'

interface PlanCardsProps {
  selectedPlan: SubscriptionPlan | null
  onPlanSelect: (plan: SubscriptionPlan) => void
}

const PLANS = [
  {
    id: SubscriptionPlan.BASIC,
    name: 'Basic',
    price: 99,
    period: 'lună',
    description: 'Perfect pentru magazine mici și începători',
    icon: Star,
    features: [
      'Până la 50 de produse',
      '1 magazin',
      'Suport email',
      'Statistici de bază',
      'Integrare plăți',
      'SSL securizat'
    ],
    popular: false,
    color: 'blue'
  },
  {
    id: SubscriptionPlan.PREMIUM,
    name: 'Premium',
    price: 199,
    period: 'lună',
    description: 'Ideal pentru magazine în creștere',
    icon: Zap,
    features: [
      'Până la 500 de produse',
      '3 magazine',
      'Suport priorititar',
      'Statistici avansate',
      'Marketing tools',
      'API acces',
      'Backup automat',
      'Integrare eFACTURA'
    ],
    popular: true,
    color: 'purple'
  },
  {
    id: SubscriptionPlan.ENTERPRISE,
    name: 'Enterprise',
    price: 399,
    period: 'lună',
    description: 'Pentru magazine mari și corporații',
    icon: Building,
    features: [
      'Produse nelimitate',
      'Magazine nelimitate',
      'Suport dedicat 24/7',
      'Analytics personalizate',
      'White-label',
      'API complet',
      'Backup premium',
      'Integrare ANAF completă',
      'Manager dedicat'
    ],
    popular: false,
    color: 'gold'
  }
]

export function PlanCards({ selectedPlan, onPlanSelect }: PlanCardsProps) {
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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
            onClick={() => onPlanSelect(plan.id)}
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
                <span className="text-4xl font-bold text-gray-900">{plan.price}€</span>
                <span className="text-gray-600">/{plan.period}</span>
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
                onPlanSelect(plan.id)
              }}
            >
              {isSelected ? 'Selectat' : 'Selectează'}
            </button>
          </div>
        )
      })}
    </div>
  )
}
