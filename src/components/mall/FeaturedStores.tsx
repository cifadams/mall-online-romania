'use client'

import Link from 'next/link'
import { Star, MapPin, ExternalLink, ShoppingBag } from 'lucide-react'

const FEATURED_STORES = [
  {
    id: 1,
    name: 'Zara București',
    category: 'Îmbrăcăminte Lux',
    floor: 1,
    subdomain: 'zara-bucuresti',
    rating: 4.8,
    reviewCount: 1247,
    description: 'Modă contemporană pentru femei, bărbați și copii',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: true
  },
  {
    id: 2,
    name: 'Media Galaxy',
    category: 'Electronice & Tech',
    floor: 2,
    subdomain: 'media-galaxy',
    rating: 4.6,
    reviewCount: 892,
    description: 'Electronice, telefoane, laptopuri și accesorii',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: true
  },
  {
    id: 3,
    name: 'Nike Store',
    category: 'Sport & Outdoor',
    floor: 4,
    subdomain: 'nike-store',
    rating: 4.7,
    reviewCount: 1563,
    description: 'Echipamente sportive și încălțăminte Nike',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: true
  },
  {
    id: 4,
    name: 'Pandora',
    category: 'Bijuterii & Accesorii',
    floor: 3,
    subdomain: 'pandora-romania',
    rating: 4.9,
    reviewCount: 734,
    description: 'Bijuterii personalizate și accesorii Pandora',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: false
  },
  {
    id: 5,
    name: 'IKEA România',
    category: 'Casă & Grădină',
    floor: 5,
    subdomain: 'ikea-romania',
    rating: 4.5,
    reviewCount: 2103,
    description: 'Mobilă, decorațiuni și soluții pentru casă',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: true
  },
  {
    id: 6,
    name: 'Sephora',
    category: 'Cosmetice & Parfumuri',
    floor: 1,
    subdomain: 'sephora-romania',
    rating: 4.4,
    reviewCount: 567,
    description: 'Cosmetice, parfumuri și produse de îngrijire',
    image: '/api/placeholder/300/200',
    isVerified: true,
    isPopular: false
  }
]

export function FeaturedStores() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Magazine recomandate
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descoperă magazinele noastre cele mai populare și verificate
          </p>
        </div>

        {/* Featured Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {FEATURED_STORES.map((store) => (
            <div
              key={store.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              {/* Store Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingBag className="h-16 w-16 text-gray-400" />
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {store.isVerified && (
                    <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Verificat
                    </span>
                  )}
                  {store.isPopular && (
                    <span className="bg-primary-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      Popular
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold text-gray-900">{store.rating}</span>
                  </div>
                </div>
              </div>

              {/* Store Info */}
              <div className="p-6">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{store.name}</h3>
                </div>
                
                <div className="flex items-center space-x-1 text-gray-600 mb-3">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">Etajul {store.floor} • {store.category}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {store.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-900">{store.rating}</span>
                    <span className="text-sm text-gray-500">({store.reviewCount} recenzii)</span>
                  </div>
                </div>

                <Link
                  href={`https://${store.subdomain}.mallonlineromania.ro`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2 group"
                >
                  <span>Vizitează magazinul</span>
                  <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Stores Button */}
        <div className="text-center">
          <Link
            href="/stores"
            className="inline-flex items-center space-x-2 bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-primary-600 hover:text-white transition-colors"
          >
            <span>Vezi toate magazinele</span>
            <ExternalLink className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

