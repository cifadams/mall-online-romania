import { ShoppingBag, MapPin, Users, Shield, Smartphone, Headphones } from 'lucide-react'

const features = [
  {
    icon: ShoppingBag,
    title: 'Digital Shopping Experience',
    description: 'Browse and shop from multiple stores in one unified platform with seamless navigation and checkout.'
  },
  {
    icon: MapPin,
    title: 'Location-Based Services',
    description: 'Find stores near you, check real-time availability, and get directions to physical locations.'
  },
  {
    icon: Users,
    title: 'Community Features',
    description: 'Connect with other shoppers, share reviews, and discover trending products and stores.'
  },
  {
    icon: Shield,
    title: 'Secure Transactions',
    description: 'Bank-level security for all transactions with multiple payment options and buyer protection.'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Optimized for mobile devices with native app-like experience and offline capabilities.'
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description: 'Round-the-clock support in Romanian and English with multiple contact channels.'
  }
]

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Mall Online Romania?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide a comprehensive digital mall experience that brings together the best of online and offline shopping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-6">
                <feature.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
