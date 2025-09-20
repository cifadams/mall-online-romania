import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary-600 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers and discover the best shopping experience in Romania.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/signup"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <button className="flex items-center space-x-2 text-white hover:text-primary-100 font-semibold border border-white/30 px-6 py-3 rounded-lg hover:bg-white/10 transition-colors">
              <Download className="h-5 w-5" />
              <span>Download App</span>
            </button>
          </div>

          <div className="mt-8 text-primary-100">
            <p>No credit card required • Free to join • Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  )
}
