import { ShoppingBag, MapPin, Star, Clock } from 'lucide-react'

const malls = [
  {
    id: 1,
    name: 'Bucharest Mall',
    location: 'Bucharest, Romania',
    description: 'The largest shopping center in Bucharest with over 300 stores.',
    rating: 4.8,
    stores: 300,
    image: '/api/placeholder/400/300'
  },
  {
    id: 2,
    name: 'Cluj Shopping Center',
    location: 'Cluj-Napoca, Romania',
    description: 'Modern shopping experience in the heart of Transylvania.',
    rating: 4.6,
    stores: 150,
    image: '/api/placeholder/400/300'
  },
  {
    id: 3,
    name: 'Timisoara Plaza',
    location: 'Timisoara, Romania',
    description: 'Contemporary mall featuring international and local brands.',
    rating: 4.7,
    stores: 200,
    image: '/api/placeholder/400/300'
  },
  {
    id: 4,
    name: 'Iasi Central',
    location: 'Iasi, Romania',
    description: 'Eastern Romania\'s premier shopping destination.',
    rating: 4.5,
    stores: 120,
    image: '/api/placeholder/400/300'
  }
]

export default function Malls() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Digital Malls
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our network of digital malls across Romania, each offering a unique shopping experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {malls.map((mall) => (
            <div key={mall.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <ShoppingBag className="h-16 w-16 text-gray-400" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{mall.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{mall.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 text-gray-600 mb-3">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{mall.location}</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{mall.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <ShoppingBag className="h-4 w-4" />
                    <span className="text-sm">{mall.stores} stores</span>
                  </div>
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            View All Malls
          </button>
        </div>
      </div>
    </div>
  )
}
