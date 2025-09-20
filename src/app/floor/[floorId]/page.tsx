'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowUp, ArrowDown, ShoppingBag, MapPin, Star, Filter, Search } from 'lucide-react'

const FLOOR_DATA = {
  1: {
    name: 'Etajul 1',
    title: 'Îmbrăcăminte & Încălțăminte',
    description: 'Modă, haine, încălțăminte și accesorii pentru toate gusturile',
    color: 'from-pink-500 to-rose-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    categories: [
      {
        name: 'Îmbrăcăminte Lux',
        stores: [
          { name: 'Zara București', subdomain: 'zara-bucuresti', rating: 4.8, reviewCount: 1247, isVerified: true },
          { name: 'H&M România', subdomain: 'hm-romania', rating: 4.6, reviewCount: 892, isVerified: true },
          { name: 'Mango Store', subdomain: 'mango-store', rating: 4.7, reviewCount: 634, isVerified: true },
          { name: 'Massimo Dutti', subdomain: 'massimo-dutti', rating: 4.9, reviewCount: 423, isVerified: true }
        ]
      },
      {
        name: 'Încălțăminte & Genți',
        stores: [
          { name: 'Nike Store', subdomain: 'nike-store', rating: 4.7, reviewCount: 1563, isVerified: true },
          { name: 'Adidas România', subdomain: 'adidas-romania', rating: 4.6, reviewCount: 1204, isVerified: true },
          { name: 'Puma Store', subdomain: 'puma-store', rating: 4.5, reviewCount: 789, isVerified: true },
          { name: 'Converse', subdomain: 'converse-romania', rating: 4.4, reviewCount: 567, isVerified: true }
        ]
      },
      {
        name: 'Cosmetice & Parfumuri',
        stores: [
          { name: 'Sephora România', subdomain: 'sephora-romania', rating: 4.4, reviewCount: 567, isVerified: true },
          { name: 'Douglas', subdomain: 'douglas-romania', rating: 4.3, reviewCount: 445, isVerified: true },
          { name: 'Kiko Milano', subdomain: 'kiko-milano', rating: 4.5, reviewCount: 334, isVerified: true }
        ]
      }
    ]
  },
  2: {
    name: 'Etajul 2',
    title: 'Electronice & Tech',
    description: 'Telefoane, laptopuri, gadgeturi și electronice de ultimă generație',
    color: 'from-blue-500 to-indigo-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    categories: [
      {
        name: 'Telefoane & Tablete',
        stores: [
          { name: 'Media Galaxy', subdomain: 'media-galaxy', rating: 4.6, reviewCount: 892, isVerified: true },
          { name: 'Altex România', subdomain: 'altex-romania', rating: 4.5, reviewCount: 1203, isVerified: true },
          { name: 'eMAG Store', subdomain: 'emag-store', rating: 4.7, reviewCount: 2104, isVerified: true },
          { name: 'Flanco', subdomain: 'flanco-romania', rating: 4.4, reviewCount: 678, isVerified: true }
        ]
      },
      {
        name: 'Laptopuri & PC',
        stores: [
          { name: 'PC Garage', subdomain: 'pc-garage', rating: 4.8, reviewCount: 1456, isVerified: true },
          { name: 'Cel.ro', subdomain: 'cel-romania', rating: 4.6, reviewCount: 1123, isVerified: true },
          { name: 'IT Galaxy', subdomain: 'it-galaxy', rating: 4.5, reviewCount: 789, isVerified: true }
        ]
      },
      {
        name: 'Gadgeturi & Accesorii',
        stores: [
          { name: 'Apple Store', subdomain: 'apple-store-romania', rating: 4.9, reviewCount: 2345, isVerified: true },
          { name: 'Samsung Experience', subdomain: 'samsung-experience', rating: 4.7, reviewCount: 1876, isVerified: true },
          { name: 'Xiaomi Store', subdomain: 'xiaomi-store', rating: 4.6, reviewCount: 1234, isVerified: true }
        ]
      }
    ]
  },
  3: {
    name: 'Etajul 3',
    title: 'Bijuterii & Accesorii',
    description: 'Bijuterii, ceasuri, accesorii de lux și parfumuri premium',
    color: 'from-yellow-500 to-amber-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    categories: [
      {
        name: 'Bijuterii de Aur',
        stores: [
          { name: 'Pandora România', subdomain: 'pandora-romania', rating: 4.9, reviewCount: 734, isVerified: true },
          { name: 'Swarovski', subdomain: 'swarovski-romania', rating: 4.8, reviewCount: 567, isVerified: true },
          { name: 'Tiffany & Co', subdomain: 'tiffany-co', rating: 4.9, reviewCount: 234, isVerified: true }
        ]
      },
      {
        name: 'Ceasuri',
        stores: [
          { name: 'Rolex Boutique', subdomain: 'rolex-boutique', rating: 4.9, reviewCount: 123, isVerified: true },
          { name: 'Omega Store', subdomain: 'omega-store', rating: 4.8, reviewCount: 89, isVerified: true },
          { name: 'Tag Heuer', subdomain: 'tag-heuer', rating: 4.7, reviewCount: 156, isVerified: true }
        ]
      },
      {
        name: 'Parfumuri Premium',
        stores: [
          { name: 'Chanel Boutique', subdomain: 'chanel-boutique', rating: 4.9, reviewCount: 345, isVerified: true },
          { name: 'Dior Store', subdomain: 'dior-store', rating: 4.8, reviewCount: 278, isVerified: true },
          { name: 'Tom Ford', subdomain: 'tom-ford', rating: 4.7, reviewCount: 189, isVerified: true }
        ]
      }
    ]
  },
  4: {
    name: 'Etajul 4',
    title: 'Sport & Outdoor',
    description: 'Echipamente sportive și pentru activități în aer liber',
    color: 'from-green-500 to-emerald-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    categories: [
      {
        name: 'Echipamente Sport',
        stores: [
          { name: 'Decathlon România', subdomain: 'decathlon-romania', rating: 4.6, reviewCount: 2103, isVerified: true },
          { name: 'Intersport', subdomain: 'intersport-romania', rating: 4.5, reviewCount: 1456, isVerified: true },
          { name: 'Sport Direct', subdomain: 'sport-direct', rating: 4.4, reviewCount: 892, isVerified: true }
        ]
      },
      {
        name: 'Fitness & Wellness',
        stores: [
          { name: 'World Class Store', subdomain: 'world-class-store', rating: 4.7, reviewCount: 567, isVerified: true },
          { name: 'Smart Fit', subdomain: 'smart-fit', rating: 4.6, reviewCount: 445, isVerified: true },
          { name: 'Fitness First', subdomain: 'fitness-first', rating: 4.5, reviewCount: 334, isVerified: true }
        ]
      },
      {
        name: 'Outdoor & Camping',
        stores: [
          { name: 'Camping Store', subdomain: 'camping-store', rating: 4.8, reviewCount: 789, isVerified: true },
          { name: 'Mountain Gear', subdomain: 'mountain-gear', rating: 4.7, reviewCount: 456, isVerified: true },
          { name: 'Outdoor Pro', subdomain: 'outdoor-pro', rating: 4.6, reviewCount: 323, isVerified: true }
        ]
      }
    ]
  },
  5: {
    name: 'Etajul 5',
    title: 'Casă & Grădină',
    description: 'Mobilă, decorațiuni, grădinărit și produse pentru casă',
    color: 'from-purple-500 to-violet-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    categories: [
      {
        name: 'Mobilă & Decorațiuni',
        stores: [
          { name: 'IKEA România', subdomain: 'ikea-romania', rating: 4.5, reviewCount: 2103, isVerified: true },
          { name: 'JYSK România', subdomain: 'jysk-romania', rating: 4.4, reviewCount: 1456, isVerified: true },
          { name: 'Mobexpert', subdomain: 'mobexpert', rating: 4.6, reviewCount: 892, isVerified: true }
        ]
      },
      {
        name: 'Grădinărit',
        stores: [
          { name: 'Dedeman', subdomain: 'dedeman-romania', rating: 4.7, reviewCount: 1567, isVerified: true },
          { name: 'Leroy Merlin', subdomain: 'leroy-merlin', rating: 4.6, reviewCount: 1234, isVerified: true },
          { name: 'Brico Depot', subdomain: 'brico-depot', rating: 4.5, reviewCount: 789, isVerified: true }
        ]
      },
      {
        name: 'Electrocasnice',
        stores: [
          { name: 'Altex Casa', subdomain: 'altex-casa', rating: 4.6, reviewCount: 1123, isVerified: true },
          { name: 'Flanco Casa', subdomain: 'flanco-casa', rating: 4.5, reviewCount: 890, isVerified: true },
          { name: 'Media Galaxy Casa', subdomain: 'media-galaxy-casa', rating: 4.7, reviewCount: 1456, isVerified: true }
        ]
      }
    ]
  }
}

export default function FloorPage() {
  const params = useParams()
  const floorId = parseInt(params.floorId as string)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const floorData = FLOOR_DATA[floorId as keyof typeof FLOOR_DATA]

  if (!floorData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Etajul nu a fost găsit</h1>
          <Link href="/" className="text-primary-600 hover:underline">
            Înapoi la homepage
          </Link>
        </div>
      </div>
    )
  }

  const filteredCategories = floorData.categories.filter(category => {
    if (selectedCategory && category.name !== selectedCategory) return false
    if (searchTerm) {
      return category.stores.some(store => 
        store.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Floor Header */}
      <div className={`bg-gradient-to-r ${floorData.color} text-white py-16`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{floorData.name}</h1>
            <h2 className="text-2xl md:text-3xl font-light mb-6">{floorData.title}</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              {floorData.description}
            </p>
            
            {/* Navigation */}
            <div className="flex items-center justify-center space-x-4">
              {floorId > 1 && (
                <Link
                  href={`/floor/${floorId - 1}`}
                  className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                >
                  <ArrowDown className="h-5 w-5" />
                  <span>Etajul {floorId - 1}</span>
                </Link>
              )}
              
              <Link
                href="/"
                className="bg-white/20 backdrop-blur-sm px-6 py-2 rounded-lg hover:bg-white/30 transition-colors"
              >
                Harta Mall-ului
              </Link>
              
              {floorId < 5 && (
                <Link
                  href={`/floor/${floorId + 1}`}
                  className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                >
                  <span>Etajul {floorId + 1}</span>
                  <ArrowUp className="h-5 w-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Caută magazine..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedCategory || ''}
                onChange={(e) => setSelectedCategory(e.target.value || null)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">Toate categoriile</option>
                {floorData.categories.map((category) => (
                  <option key={category.name} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Categories and Stores */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredCategories.map((category) => (
          <div key={category.name} className="mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">{category.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {category.stores.map((store) => (
                <div
                  key={store.subdomain}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
                >
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {store.name}
                      </h4>
                      {store.isVerified && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                          Verificat
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-1 mb-4">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium text-gray-900">{store.rating}</span>
                      <span className="text-sm text-gray-500">({store.reviewCount} recenzii)</span>
                    </div>
                    
                    <Link
                      href={`https://${store.subdomain}.mallonlineromania.ro`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Vizitează</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Escalator Navigation */}
      <div className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            {floorId > 1 ? (
              <Link
                href={`/floor/${floorId - 1}`}
                className="flex items-center space-x-3 bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg transition-colors"
              >
                <ArrowDown className="h-5 w-5" />
                <div className="text-left">
                  <div className="text-sm text-gray-600">Etajul {floorId - 1}</div>
                  <div className="font-semibold text-gray-900">
                    {FLOOR_DATA[(floorId - 1) as keyof typeof FLOOR_DATA]?.title}
                  </div>
                </div>
              </Link>
            ) : (
              <div></div>
            )}
            
            <div className="text-center">
              <div className="text-sm text-gray-600">ESCALATOR</div>
              <div className="flex items-center space-x-2">
                <ArrowUp className="h-6 w-6 text-gray-400" />
                <ArrowDown className="h-6 w-6 text-gray-400" />
              </div>
            </div>
            
            {floorId < 5 ? (
              <Link
                href={`/floor/${floorId + 1}`}
                className="flex items-center space-x-3 bg-gray-100 hover:bg-gray-200 px-6 py-3 rounded-lg transition-colors"
              >
                <div className="text-right">
                  <div className="text-sm text-gray-600">Etajul {floorId + 1}</div>
                  <div className="font-semibold text-gray-900">
                    {FLOOR_DATA[(floorId + 1) as keyof typeof FLOOR_DATA]?.title}
                  </div>
                </div>
                <ArrowUp className="h-5 w-5" />
              </Link>
            ) : (
              <div></div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

