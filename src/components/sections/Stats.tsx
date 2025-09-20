import { TrendingUp, Users, ShoppingCart, Star } from 'lucide-react'

const stats = [
  {
    icon: TrendingUp,
    value: '95%',
    label: 'Customer Satisfaction',
    description: 'Based on user reviews and feedback'
  },
  {
    icon: Users,
    value: '1M+',
    label: 'Active Users',
    description: 'Growing community of shoppers'
  },
  {
    icon: ShoppingCart,
    value: '€50M+',
    label: 'Total Sales',
    description: 'Processed through our platform'
  },
  {
    icon: Star,
    value: '4.8/5',
    label: 'Average Rating',
    description: 'From app store reviews'
  }
]

export function Stats() {
  return (
    <section className="py-20 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Trusted by Millions
          </h2>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Our platform has become the go-to destination for digital shopping in Romania.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-xl font-semibold text-white mb-2">
                {stat.label}
              </div>
              <div className="text-primary-100">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
