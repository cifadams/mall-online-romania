'use client'

import { useState, useEffect } from 'react'

interface MallBackgroundProps {
  variant?: 'entrance' | 'floor' | 'store' | 'animated'
  floorNumber?: number
}

export function MallBackground({ variant = 'entrance', floorNumber = 1 }: MallBackgroundProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const getTimeOfDay = () => {
    const hour = currentTime.getHours()
    if (hour >= 6 && hour < 12) return 'morning'
    if (hour >= 12 && hour < 18) return 'afternoon'
    if (hour >= 18 && hour < 22) return 'evening'
    return 'night'
  }

  const timeOfDay = getTimeOfDay()

  if (variant === 'entrance') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated Mall Exterior */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
          {/* Mall Building Silhouette */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-3/4">
            {/* Main Building */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-full bg-gradient-to-t from-gray-800 to-gray-600 rounded-t-3xl shadow-2xl">
              {/* Windows with lights */}
              {Array.from({ length: 5 }).map((_, floor) => (
                <div key={floor} className="absolute left-4 right-4 h-1/5" style={{ top: `${floor * 20}%` }}>
                  <div className="grid grid-cols-8 gap-2 h-full">
                    {Array.from({ length: 8 }).map((_, window) => (
                      <div
                        key={window}
                        className={`rounded-sm transition-all duration-1000 ${
                          Math.random() > 0.3 
                            ? 'bg-yellow-300 shadow-lg shadow-yellow-300/50' 
                            : 'bg-gray-700'
                        }`}
                        style={{
                          animationDelay: `${Math.random() * 2}s`,
                          animation: 'windowFlicker 3s infinite'
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Mall Sign */}
            <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="bg-gradient-to-r from-red-600 via-yellow-500 to-blue-600 p-4 rounded-2xl shadow-2xl">
                <h1 className="text-2xl font-bold text-white text-center">
                  MALL ONLINE ROMÂNIA
                </h1>
                <div className="text-sm text-white/80 text-center mt-1">
                  Primul Mall Digital din România
                </div>
              </div>
            </div>

            {/* Parking Lot */}
            <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-gray-700 to-gray-600">
              <div className="grid grid-cols-12 gap-1 p-2">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 rounded-sm ${
                      Math.random() > 0.7 ? 'bg-blue-500' : 'bg-gray-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Animated Elements */}
          <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-300 rounded-full animate-pulse shadow-lg shadow-yellow-300/50" />
          <div className="absolute top-20 right-20 w-3 h-3 bg-blue-300 rounded-full animate-pulse shadow-lg shadow-blue-300/50" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-green-300 rounded-full animate-pulse shadow-lg shadow-green-300/50" style={{ animationDelay: '2s' }} />

          {/* Time-based Sky */}
          <div className={`absolute inset-0 transition-all duration-2000 ${
            timeOfDay === 'morning' ? 'bg-gradient-to-b from-orange-200 to-blue-300' :
            timeOfDay === 'afternoon' ? 'bg-gradient-to-b from-blue-300 to-blue-400' :
            timeOfDay === 'evening' ? 'bg-gradient-to-b from-orange-400 to-purple-600' :
            'bg-gradient-to-b from-indigo-900 to-black'
          }`} />

          {/* Clouds */}
          <div className="absolute top-20 left-0 w-32 h-16 bg-white/20 rounded-full animate-float" />
          <div className="absolute top-32 right-0 w-24 h-12 bg-white/15 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <style jsx>{`
          @keyframes windowFlicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
        `}</style>
      </div>
    )
  }

  if (variant === 'floor') {
    const floorColors = {
      1: 'from-pink-100 to-rose-200',
      2: 'from-blue-100 to-indigo-200', 
      3: 'from-green-100 to-emerald-200',
      4: 'from-orange-100 to-red-200',
      5: 'from-purple-100 to-violet-200'
    }

    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Floor-specific Background */}
        <div className={`absolute inset-0 bg-gradient-to-br ${floorColors[floorNumber as keyof typeof floorColors] || floorColors[1]}`}>
          {/* Mall Floor Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="grid grid-cols-12 gap-4 h-full p-8">
              {Array.from({ length: 144 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white/30 rounded-lg shadow-sm"
                  style={{
                    animationDelay: `${Math.random() * 3}s`,
                    animation: 'floorGlow 4s infinite ease-in-out'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Escalator Pattern */}
          <div className="absolute right-0 top-0 bottom-0 w-32 opacity-30">
            <div className="h-full escalator" />
          </div>
          <div className="absolute left-0 top-0 bottom-0 w-32 opacity-30">
            <div className="h-full escalator" style={{ transform: 'scaleX(-1)' }} />
          </div>

          {/* Floor Number Indicator */}
          <div className="absolute top-8 left-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-gray-800">{floorNumber}</span>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes floorGlow {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.6; transform: scale(1.05); }
          }
        `}</style>
      </div>
    )
  }

  if (variant === 'store') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Store Interior Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
          {/* Store Layout Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-8 gap-8 h-full p-12">
              {Array.from({ length: 32 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-300 rounded-lg shadow-sm border-2 border-gray-200"
                  style={{
                    animationDelay: `${Math.random() * 2}s`,
                    animation: 'storePulse 3s infinite ease-in-out'
                  }}
                />
              ))}
            </div>
          </div>

          {/* Product Display Areas */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/50 rounded-xl shadow-lg border-2 border-gray-200" />
          <div className="absolute top-1/4 right-1/4 w-32 h-32 bg-white/50 rounded-xl shadow-lg border-2 border-gray-200" />
          <div className="absolute bottom-1/4 left-1/3 w-32 h-32 bg-white/50 rounded-xl shadow-lg border-2 border-gray-200" />
          <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-white/50 rounded-xl shadow-lg border-2 border-gray-200" />

          {/* Checkout Counter */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-t-2xl shadow-lg" />
        </div>

        <style jsx>{`
          @keyframes storePulse {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50% { opacity: 0.2; transform: scale(1.02); }
          }
        `}</style>
      </div>
    )
  }

  if (variant === 'animated') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated Mall Interior */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
          {/* Moving People Silhouettes */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute bottom-0 w-8 h-16 bg-gray-600 rounded-t-full opacity-60"
                style={{
                  left: `${Math.random() * 100}%`,
                  animation: `walking ${5 + Math.random() * 10}s linear infinite`,
                  animationDelay: `${Math.random() * 5}s`
                }}
              />
            ))}
          </div>

          {/* Floating Shopping Bags */}
          <div className="absolute top-1/4 left-1/4 w-6 h-8 bg-blue-500 rounded-lg opacity-40 animate-float" />
          <div className="absolute top-1/3 right-1/3 w-6 h-8 bg-pink-500 rounded-lg opacity-40 animate-float" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-6 h-8 bg-green-500 rounded-lg opacity-40 animate-float" style={{ animationDelay: '2s' }} />

          {/* Mall Directory */}
          <div className="absolute top-8 right-8 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <h3 className="font-bold text-gray-800 mb-2">Ghid Mall</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <div>Etaj 1: Modă & Frumusețe</div>
              <div>Etaj 2: Electronice & Tech</div>
              <div>Etaj 3: Casă & Living</div>
              <div>Etaj 4: Sport & Sănătate</div>
              <div>Etaj 5: Copii & Specialitate</div>
            </div>
          </div>

          {/* Digital Screens */}
          <div className="absolute top-1/4 left-8 w-32 h-20 bg-black rounded-lg shadow-lg">
            <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg animate-pulse" />
          </div>
          <div className="absolute bottom-1/4 right-8 w-32 h-20 bg-black rounded-lg shadow-lg">
            <div className="w-full h-full bg-gradient-to-r from-pink-500 to-red-500 rounded-lg animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>

        <style jsx>{`
          @keyframes walking {
            0% { transform: translateX(-100px); }
            100% { transform: translateX(calc(100vw + 100px)); }
          }
        `}</style>
      </div>
    )
  }

  return null
}


