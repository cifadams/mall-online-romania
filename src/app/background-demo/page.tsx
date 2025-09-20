'use client'

import { useState } from 'react'
import { BackgroundWrapper } from '@/components/mall/BackgroundVariants'
import { MallPattern } from '@/components/mall/MallPatterns'
import { MallBackground } from '@/components/mall/MallBackground'
import { ArrowLeft, ArrowRight, Eye, Settings } from 'lucide-react'

const backgroundVariants = [
  { id: 'entrance', name: 'Mall Entrance', description: 'Animated mall exterior with time-based sky' },
  { id: 'floor', name: 'Mall Floor', description: 'Floor-specific backgrounds with escalators' },
  { id: 'store', name: 'Store Interior', description: 'Individual store layout background' },
  { id: 'animated', name: 'Animated Mall', description: 'Dynamic mall with moving elements' },
  { id: 'glass-mall', name: 'Glass Mall', description: 'Modern glass building design' },
  { id: 'neon-mall', name: 'Neon Mall', description: 'Futuristic neon night scene' },
  { id: 'minimal-mall', name: 'Minimal Mall', description: 'Clean, minimal design' },
  { id: 'luxury-mall', name: 'Luxury Mall', description: 'Gold and luxury theme' },
  { id: 'tech-mall', name: 'Tech Mall', description: 'High-tech futuristic design' },
]

const patternVariants = [
  { id: 'shopping-cart', name: 'Shopping Cart Pattern', description: 'Floating shopping cart icons' },
  { id: 'store-grid', name: 'Store Grid', description: 'Grid layout of store units' },
  { id: 'escalator', name: 'Escalator Pattern', description: 'Moving escalator animation' },
  { id: 'floor-plan', name: 'Floor Plan', description: 'Mall floor plan layout' },
  { id: 'product-grid', name: 'Product Grid', description: 'Product display grid' },
  { id: 'checkout-flow', name: 'Checkout Flow', description: 'Checkout counter pattern' },
]

export default function BackgroundDemoPage() {
  const [currentVariant, setCurrentVariant] = useState(0)
  const [currentPattern, setCurrentPattern] = useState(0)
  const [showPattern, setShowPattern] = useState(false)
  const [currentFloor, setCurrentFloor] = useState(1)

  const nextVariant = () => {
    setCurrentVariant((prev) => (prev + 1) % backgroundVariants.length)
  }

  const prevVariant = () => {
    setCurrentVariant((prev) => (prev - 1 + backgroundVariants.length) % backgroundVariants.length)
  }

  const nextPattern = () => {
    setCurrentPattern((prev) => (prev + 1) % patternVariants.length)
  }

  const prevPattern = () => {
    setCurrentPattern((prev) => (prev - 1 + patternVariants.length) % patternVariants.length)
  }

  const currentBackground = backgroundVariants[currentVariant]
  const currentPatternData = patternVariants[currentPattern]

  const renderBackground = () => {
    if (currentBackground.id === 'entrance') {
      return <MallBackground variant="entrance" />
    }
    if (currentBackground.id === 'floor') {
      return <MallBackground variant="floor" floorNumber={currentFloor} />
    }
    if (currentBackground.id === 'store') {
      return <MallBackground variant="store" />
    }
    if (currentBackground.id === 'animated') {
      return <MallBackground variant="animated" />
    }
    return (
      <BackgroundWrapper variant={currentBackground.id as any}>
        <div />
      </BackgroundWrapper>
    )
  }

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      {renderBackground()}
      
      {/* Pattern Overlay */}
      {showPattern && (
        <MallPattern pattern={currentPatternData.id as any}>
          <div />
        </MallPattern>
      )}

      {/* Controls */}
      <div className="fixed top-4 left-4 right-4 z-50">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">Mall Background Demo</h1>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowPattern(!showPattern)}
                className={`p-2 rounded-lg transition-colors ${
                  showPattern ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                <Eye className="h-5 w-5" />
              </button>
              <button className="p-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors">
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Background Controls */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Background Variants</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={prevVariant}
                className="p-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              
              <div className="flex-1 text-center">
                <h4 className="font-semibold text-gray-900">{currentBackground.name}</h4>
                <p className="text-sm text-gray-600">{currentBackground.description}</p>
              </div>
              
              <button
                onClick={nextVariant}
                className="p-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Floor Controls (for floor variant) */}
          {currentBackground.id === 'floor' && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Floor Selection</h3>
              <div className="flex space-x-2">
                {[1, 2, 3, 4, 5].map((floor) => (
                  <button
                    key={floor}
                    onClick={() => setCurrentFloor(floor)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      currentFloor === floor
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Etajul {floor}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Pattern Controls */}
          {showPattern && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Pattern Overlays</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={prevPattern}
                  className="p-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                
                <div className="flex-1 text-center">
                  <h4 className="font-semibold text-gray-900">{currentPatternData.name}</h4>
                  <p className="text-sm text-gray-600">{currentPatternData.description}</p>
                </div>
                
                <button
                  onClick={nextPattern}
                  className="p-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content Demo */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Mall Online România
            </h1>
            <p className="text-2xl text-gray-700 mb-8">
              Primul mall digital din România
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Magazine</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
                <div className="text-gray-600">Clienți</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">4.8</div>
                <div className="text-gray-600">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="fixed bottom-4 left-4 right-4 z-50">
        <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-4 text-white text-center">
          <p className="text-sm">
            Folosește controalele de sus pentru a schimba background-urile și pattern-urile
          </p>
        </div>
      </div>
    </div>
  )
}


