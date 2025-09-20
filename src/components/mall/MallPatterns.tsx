'use client'

import { ReactNode } from 'react'

interface MallPatternProps {
  children: ReactNode
  pattern: 'shopping-cart' | 'store-grid' | 'escalator' | 'floor-plan' | 'product-grid' | 'checkout-flow'
}

export function MallPattern({ children, pattern }: MallPatternProps) {
  const getPatternStyle = () => {
    switch (pattern) {
      case 'shopping-cart':
        return (
          <div className="fixed inset-0 -z-10 opacity-5">
            <div className="absolute inset-0">
              {/* Shopping Cart Icons Pattern */}
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute text-gray-400"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    fontSize: `${20 + Math.random() * 40}px`,
                    animationDelay: `${Math.random() * 5}s`,
                    animation: 'cartFloat 8s infinite ease-in-out'
                  }}
                >
                  🛒
                </div>
              ))}
            </div>
          </div>
        )

      case 'store-grid':
        return (
          <div className="fixed inset-0 -z-10 opacity-10">
            <div className="absolute inset-0">
              {/* Store Grid Pattern */}
              <div className="grid grid-cols-12 gap-4 h-full p-8">
                {Array.from({ length: 144 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-blue-200 to-purple-200 rounded-lg border-2 border-white/50 shadow-sm"
                    style={{
                      animationDelay: `${Math.random() * 3}s`,
                      animation: 'storeGlow 6s infinite ease-in-out'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case 'escalator':
        return (
          <div className="fixed inset-0 -z-10 opacity-20">
            <div className="absolute inset-0">
              {/* Escalator Pattern */}
              <div className="absolute right-0 top-0 bottom-0 w-32">
                <div className="h-full escalator" />
              </div>
              <div className="absolute left-0 top-0 bottom-0 w-32">
                <div className="h-full escalator" style={{ transform: 'scaleX(-1)' }} />
              </div>
              
              {/* Moving Steps */}
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-24 h-2 bg-gradient-to-r from-gray-300 to-gray-400 rounded-sm"
                  style={{
                    right: '32px',
                    top: `${i * 5}%`,
                    animationDelay: `${i * 0.2}s`,
                    animation: 'escalatorMove 4s linear infinite'
                  }}
                />
              ))}
            </div>
          </div>
        )

      case 'floor-plan':
        return (
          <div className="fixed inset-0 -z-10 opacity-15">
            <div className="absolute inset-0">
              {/* Mall Floor Plan Pattern */}
              <div className="grid grid-cols-8 gap-8 h-full p-12">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div
                    key={i}
                    className="relative"
                  >
                    {/* Store Unit */}
                    <div className="w-full h-24 bg-gradient-to-br from-green-200 to-blue-200 rounded-lg border-2 border-white/50 shadow-sm">
                      {/* Store Number */}
                      <div className="absolute top-1 left-1 text-xs font-bold text-gray-600">
                        {i + 1}
                      </div>
                      {/* Store Type Icon */}
                      <div className="absolute bottom-1 right-1 text-lg">
                        {['👗', '👔', '👟', '💍', '💄', '📱', '💻', '🎮'][i % 8]}
                      </div>
                    </div>
                    
                    {/* Aisle */}
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gray-300 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      case 'product-grid':
        return (
          <div className="fixed inset-0 -z-10 opacity-10">
            <div className="absolute inset-0">
              {/* Product Grid Pattern */}
              <div className="grid grid-cols-16 gap-2 h-full p-4">
                {Array.from({ length: 256 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-to-br from-pink-200 to-purple-200 rounded-sm border border-white/30"
                    style={{
                      animationDelay: `${Math.random() * 4}s`,
                      animation: 'productShimmer 5s infinite ease-in-out'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )

      case 'checkout-flow':
        return (
          <div className="fixed inset-0 -z-10 opacity-20">
            <div className="absolute inset-0">
              {/* Checkout Flow Pattern */}
              <div className="absolute bottom-0 left-0 right-0 h-1/3">
                {/* Checkout Counters */}
                <div className="grid grid-cols-6 gap-8 h-full p-8">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-t from-blue-300 to-blue-200 rounded-t-2xl border-2 border-white/50 shadow-lg"
                      style={{
                        animationDelay: `${i * 0.5}s`,
                        animation: 'checkoutPulse 3s infinite ease-in-out'
                      }}
                    >
                      {/* Cash Register */}
                      <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-6 bg-gray-400 rounded border border-gray-500" />
                      {/* Queue Line */}
                      <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-2 h-16 bg-yellow-300 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <>
      {getPatternStyle()}
      <style jsx>{`
        @keyframes cartFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes storeGlow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        
        @keyframes escalatorMove {
          0% { transform: translateY(-100vh); }
          100% { transform: translateY(100vh); }
        }
        
        @keyframes productShimmer {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes checkoutPulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.02); }
        }
      `}</style>
      {children}
    </>
  )
}


