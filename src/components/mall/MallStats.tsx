'use client'

import { useState, useEffect } from 'react'
import { ShoppingBag, Users, Star, TrendingUp, MapPin, Clock } from 'lucide-react'

const STATS = [
  {
    icon: ShoppingBag,
    value: 500,
    suffix: '+',
    label: 'Magazine active',
    description: 'În toate categoriile',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    icon: Users,
    value: 50000,
    suffix: '+',
    label: 'Clienți activi',
    description: 'Luna aceasta',
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    icon: Star,
    value: 4.8,
    suffix: '/5',
    label: 'Rating mediu',
    description: 'De la clienți',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100'
  },
  {
    icon: TrendingUp,
    value: 25,
    suffix: '%',
    label: 'Creștere lunară',
    description: 'Vânzări vs luna trecută',
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  {
    icon: MapPin,
    value: 5,
    suffix: '',
    label: 'Etaje',
    description: 'Categorii organizate',
    color: 'text-red-600',
    bgColor: 'bg-red-100'
  },
  {
    icon: Clock,
    value: 24,
    suffix: '/7',
    label: 'Disponibil',
    description: 'Non-stop shopping',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-100'
  }
]

export function MallStats() {
  const [animatedStats, setAnimatedStats] = useState(STATS.map(stat => ({ ...stat, animatedValue: 0 })))

  useEffect(() => {
    const animateStats = () => {
      setAnimatedStats(prevStats => 
        prevStats.map(stat => {
          const targetValue = stat.value
          const increment = targetValue / 50 // Animate over 50 steps
          
          return {
            ...stat,
            animatedValue: Math.min(stat.animatedValue + increment, targetValue)
          }
        })
      )
    }

    const interval = setInterval(animateStats, 50)
    
    // Stop animation after 2.5 seconds
    setTimeout(() => {
      clearInterval(interval)
      setAnimatedStats(STATS.map(stat => ({ ...stat, animatedValue: stat.value })))
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Mall Online România în cifre
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Platforma noastră digitală conectează mii de clienți cu sute de magazine din toată România
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {animatedStats.map((stat, index) => {
            const IconComponent = stat.icon
            const displayValue = Number.isInteger(stat.animatedValue) 
              ? stat.animatedValue 
              : stat.animatedValue.toFixed(1)
            
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <IconComponent className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline space-x-1">
                      <span className="text-3xl font-bold text-gray-900">
                        {displayValue}
                      </span>
                      <span className="text-xl font-semibold text-gray-600">
                        {stat.suffix}
                      </span>
                    </div>
                    <div className="text-lg font-semibold text-gray-900 mt-1">
                      {stat.label}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.description}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                De ce să alegi Mall Online România?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Magazine verificate și de încredere</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Livrare rapidă în toată România</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Suport clienți în română</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">Plăți securizate și returnări ușoare</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="text-4xl font-bold text-primary-600 mb-2">99%</div>
                <div className="text-lg font-semibold text-gray-900 mb-2">Satisfacție clienți</div>
                <div className="text-sm text-gray-600">Bazat pe recenzii și feedback</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

