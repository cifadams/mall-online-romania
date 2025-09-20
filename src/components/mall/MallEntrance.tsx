'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ShoppingBag, Users, Star, Sparkles } from 'lucide-react'
import { MallBackground } from './MallBackground'

export function MallEntrance() {
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  return (
    <section className="relative min-h-screen mall-entrance overflow-hidden">
      {/* Dynamic Mall Background */}
      <MallBackground variant="entrance" />

      {/* Romanian Flag Accent */}
      <div className="absolute top-0 left-0 right-0 h-2 romanian-flag z-10"></div>

      {/* Mall Entrance */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-5xl mx-auto">
          {/* Mall Logo */}
          <div className="mb-12 animate-fade-in">
            <div className="flex items-center justify-center mb-8">
              <div className="relative">
                <ShoppingBag className="h-20 w-20 text-white mr-6 animate-float" />
                <div className="absolute -top-2 -right-2">
                  <Sparkles className="h-6 w-6 text-yellow-300 animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="text-7xl md:text-9xl font-bold text-white font-display">
                  Mall Online
                </h1>
                <h2 className="text-4xl md:text-5xl font-light text-yellow-300 mt-2">
                  România
                </h2>
              </div>
            </div>
            <p className="text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Primul mall digital din România. Descoperă sute de magazine, 
              mii de produse și o experiență de cumpărături unică organizată pe 5 etaje tematice.
            </p>
          </div>

          {/* Animated Glass Doors */}
          <div className="mb-16 animate-slide-up">
            <div 
              className="relative mx-auto w-96 h-[500px] cursor-pointer group"
              onClick={() => setDoorsOpen(!doorsOpen)}
              onMouseEnter={() => {
                setDoorsOpen(true)
                setIsHovering(true)
              }}
              onMouseLeave={() => {
                setDoorsOpen(false)
                setIsHovering(false)
              }}
            >
              {/* Door Frame */}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl shadow-2xl border-4 border-gray-600">
                <div className="absolute inset-4 bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl"></div>
              </div>
              
              {/* Glass Effect */}
              <div className="absolute inset-4 bg-gradient-to-b from-white/20 to-transparent rounded-xl backdrop-blur-sm"></div>
              
              {/* Left Door */}
              <div 
                className={`absolute left-4 top-4 w-[calc(50%-8px)] h-[calc(100%-32px)] bg-gradient-to-br from-blue-600/80 to-blue-800/80 rounded-l-xl border-r-2 border-blue-500/50 transition-all duration-1000 ease-in-out backdrop-blur-sm ${
                  doorsOpen ? '-translate-x-full opacity-0' : 'translate-x-0 opacity-100'
                }`}
                style={{ transformOrigin: 'left center' }}
              >
                <div className="flex items-center justify-center h-full relative">
                  <div className="w-12 h-12 bg-white/30 rounded-full shadow-lg backdrop-blur-sm"></div>
                  <div className="absolute top-8 left-8 w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="absolute bottom-8 right-8 w-1 h-1 bg-white/30 rounded-full"></div>
                </div>
              </div>
              
              {/* Right Door */}
              <div 
                className={`absolute right-4 top-4 w-[calc(50%-8px)] h-[calc(100%-32px)] bg-gradient-to-bl from-yellow-600/80 to-yellow-800/80 rounded-r-xl border-l-2 border-yellow-500/50 transition-all duration-1000 ease-in-out backdrop-blur-sm ${
                  doorsOpen ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100'
                }`}
                style={{ transformOrigin: 'right center' }}
              >
                <div className="flex items-center justify-center h-full relative">
                  <div className="w-12 h-12 bg-white/30 rounded-full shadow-lg backdrop-blur-sm"></div>
                  <div className="absolute top-8 right-8 w-2 h-2 bg-white/50 rounded-full"></div>
                  <div className="absolute bottom-8 left-8 w-1 h-1 bg-white/30 rounded-full"></div>
                </div>
              </div>

              {/* Welcome Sign */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-3 drop-shadow-lg">
                    BINE AI VENIT!
                  </div>
                  <div className="text-lg text-white/80 drop-shadow">
                    {isHovering ? 'Intră în mall-ul nostru digital' : 'Apasă pentru a intra'}
                  </div>
                  {doorsOpen && (
                    <div className="mt-4 animate-zoom-in">
                      <div className="text-2xl">🏪</div>
                      <div className="text-sm text-white/70">Mall-ul te așteaptă!</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Door Handles */}
              <div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white/20 rounded-full border-2 border-white/30 backdrop-blur-sm"></div>
            </div>
          </div>

          {/* Enter Mall Button */}
          <div className="mb-16 animate-slide-up">
            <Link
              href="/floor/1"
              className="inline-flex items-center space-x-4 bg-white text-primary-900 px-16 py-8 rounded-3xl text-3xl font-bold hover:bg-yellow-50 transition-all duration-300 transform hover:scale-105 shadow-2xl animate-pulse-glow"
            >
              <span>INTRĂ ÎN MALL</span>
              <ArrowRight className="h-10 w-10" />
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto animate-fade-in">
            <div className="text-center group">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors">
                  <ShoppingBag className="h-8 w-8 text-white" />
                </div>
                <span className="text-5xl font-bold text-white">500+</span>
              </div>
              <div className="text-white/80 text-lg">Magazine verificate</div>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <span className="text-5xl font-bold text-white">50K+</span>
              </div>
              <div className="text-white/80 text-lg">Clienți activi</div>
            </div>
            <div className="text-center group">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors">
                  <Star className="h-8 w-8 text-white" />
                </div>
                <span className="text-5xl font-bold text-white">4.8</span>
              </div>
              <div className="text-white/80 text-lg">Rating mediu</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-white/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 right-10 w-24 h-24 bg-white/10 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
      
      {/* Sparkle Effects */}
      <div className="absolute top-1/4 left-1/4 text-yellow-300 animate-pulse">✨</div>
      <div className="absolute top-1/3 right-1/3 text-white/50 animate-pulse" style={{ animationDelay: '1.5s' }}>⭐</div>
      <div className="absolute bottom-1/3 left-1/3 text-yellow-200 animate-pulse" style={{ animationDelay: '3s' }}>💫</div>
    </section>
  )
}
