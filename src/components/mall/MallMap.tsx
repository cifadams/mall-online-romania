'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUp, ArrowDown, ShoppingBag, Smartphone, Gem, Dumbbell, Home, Users, Star } from 'lucide-react'

const FLOORS = [
  {
    id: 1,
    name: 'Etajul 1',
    title: 'Modă & Frumusețe',
    description: 'Îmbrăcăminte, încălțăminte, bijuterii și cosmetice',
    icon: ShoppingBag,
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    textColor: 'text-pink-800',
    categories: [
      'Îmbrăcăminte Femei',
      'Îmbrăcăminte Bărbați', 
      'Încălțăminte',
      'Genți & Accesorii',
      'Ceasuri & Bijuterii',
      'Cosmetice & Parfumuri'
    ],
    storeCount: 45,
    featuredStores: ['Zara', 'H&M', 'Nike', 'Adidas', 'Pandora', 'Sephora']
  },
  {
    id: 2,
    name: 'Etajul 2',
    title: 'Electronice & Tech',
    description: 'Telefoane, laptopuri, gaming și accesorii tech',
    icon: Smartphone,
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-800',
    categories: [
      'Telefoane & Tablete',
      'Laptopuri & PC',
      'Electronice Casă',
      'Gaming & Console',
      'Camere & Foto',
      'Accesorii Tech'
    ],
    storeCount: 32,
    featuredStores: ['Media Galaxy', 'Altex', 'eMAG', 'Flanco', 'Apple Store', 'Samsung']
  },
  {
    id: 3,
    name: 'Etajul 3',
    title: 'Casă & Living',
    description: 'Mobilă, decorațiuni, grădinărit și electrocasnice',
    icon: Home,
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-800',
    categories: [
      'Mobilier Casă',
      'Decorațiuni',
      'Grădină & Terasă',
      'Bucătărie & Electrocasnice',
      'Textile Casă',
      'Iluminat'
    ],
    storeCount: 42,
    featuredStores: ['IKEA', 'JYSK', 'Dedeman', 'Leroy Merlin', 'Mobexpert', 'Brico Depot']
  },
  {
    id: 4,
    name: 'Etajul 4',
    title: 'Sport & Sănătate',
    description: 'Echipamente sportive, sănătate și auto',
    icon: Dumbbell,
    color: 'from-orange-500 to-red-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    textColor: 'text-orange-800',
    categories: [
      'Sport & Fitness',
      'Sănătate & Wellness',
      'Auto & Moto',
      'Scule & Grădinărit',
      'Camping & Outdoor',
      'Animale de Companie'
    ],
    storeCount: 35,
    featuredStores: ['Decathlon', 'Intersport', 'Sport Direct', 'Nike', 'World Class', 'Smart Fit']
  },
  {
    id: 5,
    name: 'Etajul 5',
    title: 'Copii & Specialitate',
    description: 'Jucării, cărți, hobby-uri și servicii profesionale',
    icon: Gem,
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    textColor: 'text-purple-800',
    categories: [
      'Copii & Bebeluși',
      'Jucării & Jocuri',
      'Cărți & Muzică',
      'Hobby & Colecții',
      'Servicii Profesionale',
      'Altele'
    ],
    storeCount: 28,
    featuredStores: ['Toys R Us', 'Carturesti', 'Hobby Games', 'Lego Store', 'FNAC', 'Diverta']
  }
]

export function MallMap() {
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null)

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Harta Mall-ului
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explorează cele 5 etaje ale mall-ului nostru digital și descoperă sute de magazine organizate pe categorii
          </p>
        </div>

        {/* Mall Building Visualization */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl">
            {/* Building Structure */}
            <div className="space-y-4">
              {FLOORS.map((floor, index) => {
                const IconComponent = floor.icon
                const isSelected = selectedFloor === floor.id
                
                return (
                  <div
                    key={floor.id}
                    className={`relative transition-all duration-300 ${
                      isSelected ? 'scale-105' : 'hover:scale-102'
                    }`}
                    onMouseEnter={() => setSelectedFloor(floor.id)}
                    onMouseLeave={() => setSelectedFloor(null)}
                  >
                    {/* Floor Card */}
                    <Link
                      href={`/floor/${floor.id}`}
                      className={`block p-6 rounded-xl border-2 transition-all duration-300 ${
                        isSelected
                          ? `${floor.bgColor} ${floor.borderColor} shadow-lg`
                          : 'bg-white border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${floor.color} flex items-center justify-center`}>
                            <IconComponent className="h-8 w-8 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{floor.name}</h3>
                            <h4 className="text-lg font-semibold text-gray-700">{floor.title}</h4>
                            <p className="text-gray-600">{floor.description}</p>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-2">
                            <Users className="h-5 w-5 text-gray-400" />
                            <span className="text-2xl font-bold text-gray-900">{floor.storeCount}</span>
                            <span className="text-gray-600">magazine</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600">4.8/5</span>
                          </div>
                        </div>
                      </div>

                      {/* Categories */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {floor.categories.map((category, catIndex) => (
                          <span
                            key={catIndex}
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              isSelected
                                ? `${floor.textColor} bg-white/50`
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {category}
                          </span>
                        ))}
                      </div>

                      {/* Featured Stores */}
                      <div className="mt-4">
                        <div className="text-sm text-gray-500 mb-2">Magazine populare:</div>
                        <div className="flex flex-wrap gap-2">
                          {floor.featuredStores.map((store, storeIndex) => (
                            <span
                              key={storeIndex}
                              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                            >
                              {store}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>

                    {/* Escalator/Stairs */}
                    {index < FLOORS.length - 1 && (
                      <div className="flex justify-center my-4">
                        <div className="flex items-center space-x-2 text-gray-400">
                          <ArrowDown className="h-6 w-6" />
                          <span className="text-sm font-medium">ESCALATOR</span>
                          <ArrowDown className="h-6 w-6" />
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Navigare rapidă</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {FLOORS.map((floor) => {
              const IconComponent = floor.icon
              return (
                <Link
                  key={floor.id}
                  href={`/floor/${floor.id}`}
                  className="group p-4 bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg"
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${floor.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-sm font-semibold text-gray-900">{floor.name}</div>
                  <div className="text-xs text-gray-600">{floor.storeCount} magazine</div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
