import { Search, Filter, ShoppingBag, Star, MapPin } from 'lucide-react'

const stores = [
  {
    id: 1,
    name: 'Zara',
    category: 'Fashion',
    mall: 'Bucharest Mall',
    rating: 4.5,
    description: 'Spanish fast fashion retailer offering trendy clothing for men, women, and children.',
    image: '/api/placeholder/300/200'
  },
  {
    id: 2,
    name: 'H&M',
    category: 'Fashion',
    mall: 'Cluj Shopping Center',
    rating: 4.3,
    description: 'Swedish multinational clothing retailer known for fast fashion.',
    image: '/api/placeholder/300/200'
  },
  {
    id: 3,
    name: 'Media Galaxy',
    category: 'Electronics',
    mall: 'Timisoara Plaza',
    rating: 4.7,
    description: 'Leading electronics and home appliances retailer in Romania.',
    image: '/api/placeholder/300/200'
  },
  {
    id: 4,
    name: 'Carrefour',
    category: 'Supermarket',
    mall: 'Iasi Central',
    rating: 4.2,
    description: 'French multinational retail corporation operating hypermarkets.',
    image: '/api/placeholder/300/200'
  },
  {
    id: 5,
    name: 'Nike',
    category: 'Sports',
    mall: 'Bucharest Mall',
    rating: 4.6,
    description: 'American multinational corporation designing and manufacturing athletic footwear.',
    image: '/api/placeholder/300/200'
  },
  {
    id: 6,
    name: 'Sephora',
    category: 'Beauty',
    mall: 'Cluj Shopping Center',
    rating: 4.4,
    description: 'French multinational retailer of personal care and beauty products.',
    image: '/api/placeholder/300/200'
  }
]

const categories = ['All', 'Fashion', 'Electronics', 'Supermarket', 'Sports', 'Beauty', 'Home', 'Books']

export default function Stores() {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Store Directory
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover thousands of stores across our digital malls. Find your favorite brands and discover new ones.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search stores..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === 'All'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <div key={store.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <ShoppingBag className="h-16 w-16 text-gray-400" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{store.name}</h3>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{store.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 text-gray-600 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{store.mall}</span>
                </div>
                
                <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full mb-3">
                  {store.category}
                </span>
                
                <p className="text-gray-600 text-sm mb-4">{store.description}</p>
                
                <button className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                  Visit Store
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Load More Stores
          </button>
        </div>
      </div>
    </div>
  )
}
