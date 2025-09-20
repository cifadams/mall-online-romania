'use client'

import Link from 'next/link'
import { Calendar, ArrowRight, Tag, TrendingUp } from 'lucide-react'

const NEWS_ITEMS = [
  {
    id: 1,
    title: 'Black Friday 2024 - Reduceri de până la 70%',
    excerpt: 'Descoperă ofertele incredibile de Black Friday în toate magazinele noastre. Reduceri de până la 70% la mii de produse.',
    date: '2024-11-15',
    category: 'Oferte',
    image: '/api/placeholder/400/250',
    isFeatured: true,
    isTrending: true
  },
  {
    id: 2,
    title: 'Noi magazine pe Etajul 2 - Electronice & Tech',
    excerpt: 'Bun venit la noile magazine de electronice: Apple Store, Samsung Experience și Xiaomi Store.',
    date: '2024-11-10',
    category: 'Noutăți',
    image: '/api/placeholder/400/250',
    isFeatured: false,
    isTrending: false
  },
  {
    id: 3,
    title: 'Programul de Crăciun - Shopping non-stop',
    excerpt: 'În perioada sărbătorilor, mall-ul nostru va fi deschis non-stop pentru a-ți face cumpărăturile mai ușoare.',
    date: '2024-11-08',
    category: 'Evenimente',
    image: '/api/placeholder/400/250',
    isFeatured: false,
    isTrending: true
  },
  {
    id: 4,
    title: 'Livrare gratuită pentru comenzi peste 200 RON',
    excerpt: 'Beneficiază de livrare gratuită în toată România pentru toate comenzile peste 200 RON.',
    date: '2024-11-05',
    category: 'Servicii',
    image: '/api/placeholder/400/250',
    isFeatured: false,
    isTrending: false
  }
]

export function MallNews() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ro-RO', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Oferte':
        return 'bg-red-100 text-red-800'
      case 'Noutăți':
        return 'bg-blue-100 text-blue-800'
      case 'Evenimente':
        return 'bg-green-100 text-green-800'
      case 'Servicii':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Noutăți și oferte
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Rămâi la curent cu cele mai noi oferte, evenimente și noutăți din mall-ul nostru
          </p>
        </div>

        {/* Featured News */}
        <div className="mb-16">
          {NEWS_ITEMS.filter(item => item.isFeatured).map((item) => (
            <div
              key={item.id}
              className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(item.category)}`}>
                      {item.category}
                    </span>
                    {item.isTrending && (
                      <div className="flex items-center space-x-1 text-yellow-300">
                        <TrendingUp className="h-4 w-4" />
                        <span className="text-sm font-medium">Trending</span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {item.title}
                  </h3>
                  
                  <p className="text-primary-100 text-lg mb-6">
                    {item.excerpt}
                  </p>
                  
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="flex items-center space-x-2 text-primary-200">
                      <Calendar className="h-5 w-5" />
                      <span>{formatDate(item.date)}</span>
                    </div>
                  </div>
                  
                  <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors flex items-center space-x-2">
                    <span>Citește mai mult</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="relative">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="aspect-video bg-white/20 rounded-lg flex items-center justify-center">
                      <Tag className="h-16 w-16 text-white/60" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ITEMS.filter(item => !item.isFeatured).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
            >
              {/* News Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Tag className="h-12 w-12 text-gray-400" />
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>

                {/* Trending Badge */}
                {item.isTrending && (
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center space-x-1 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                      <TrendingUp className="h-3 w-3" />
                      <span>Trending</span>
                    </div>
                  </div>
                )}
              </div>

              {/* News Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{formatDate(item.date)}</span>
                  </div>
                  
                  <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center space-x-1 group">
                    <span>Citește</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All News Button */}
        <div className="text-center mt-12">
          <Link
            href="/news"
            className="inline-flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            <span>Vezi toate noutățile</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

