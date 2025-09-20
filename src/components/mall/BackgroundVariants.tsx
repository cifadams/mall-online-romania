'use client'

import { ReactNode } from 'react'

interface BackgroundWrapperProps {
  children: ReactNode
  variant: 'glass-mall' | 'neon-mall' | 'minimal-mall' | 'luxury-mall' | 'tech-mall'
}

export function BackgroundWrapper({ children, variant }: BackgroundWrapperProps) {
  const getBackgroundStyle = () => {
    switch (variant) {
      case 'glass-mall':
        return (
          <div className="fixed inset-0 -z-10">
            {/* Glass Mall Exterior */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900">
              {/* Glass Building Reflection */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10" />
              
              {/* Mall Structure */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-3/4">
                {/* Main Glass Building */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full bg-gradient-to-t from-gray-800/80 to-transparent backdrop-blur-sm rounded-t-3xl border border-white/20">
                  {/* Glass Panels */}
                  <div className="absolute inset-4 grid grid-cols-6 gap-2">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 shadow-lg"
                        style={{
                          animationDelay: `${Math.random() * 3}s`,
                          animation: 'glassShimmer 4s infinite ease-in-out'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Mall Sign - Glass Effect */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-white/20 backdrop-blur-md border border-white/30 p-6 rounded-3xl shadow-2xl">
                    <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
                      MALL ONLINE ROMÂNIA
                    </h1>
                    <div className="text-sm text-white/80 text-center mt-2">
                      Primul Mall Digital din România
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Glass Elements */}
              <div className="absolute top-20 left-20 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 animate-float shadow-lg" />
              <div className="absolute top-32 right-32 w-12 h-12 bg-white/15 backdrop-blur-sm rounded-full border border-white/20 animate-float shadow-lg" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        )

      case 'neon-mall':
        return (
          <div className="fixed inset-0 -z-10">
            {/* Neon Mall Night Scene */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
              {/* Neon Building */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-3/4">
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full bg-gradient-to-t from-gray-900 to-transparent rounded-t-3xl">
                  {/* Neon Windows */}
                  {Array.from({ length: 5 }).map((_, floor) => (
                    <div key={floor} className="absolute left-4 right-4 h-1/5" style={{ top: `${floor * 20}%` }}>
                      <div className="grid grid-cols-8 gap-2 h-full">
                        {Array.from({ length: 8 }).map((_, window) => (
                          <div
                            key={window}
                            className={`rounded-sm shadow-lg ${
                              Math.random() > 0.4 
                                ? 'bg-cyan-400 shadow-cyan-400/50' 
                                : Math.random() > 0.7
                                ? 'bg-pink-400 shadow-pink-400/50'
                                : 'bg-gray-700'
                            }`}
                            style={{
                              animationDelay: `${Math.random() * 2}s`,
                              animation: 'neonFlicker 2s infinite'
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Neon Sign */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-gradient-to-r from-cyan-500 to-pink-500 p-6 rounded-2xl shadow-2xl shadow-cyan-500/50">
                    <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
                      MALL ONLINE ROMÂNIA
                    </h1>
                    <div className="text-sm text-white/90 text-center mt-2">
                      Primul Mall Digital din România
                    </div>
                  </div>
                </div>
              </div>

              {/* Neon Accents */}
              <div className="absolute top-10 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50" />
              <div className="absolute top-20 right-20 w-3 h-3 bg-pink-400 rounded-full animate-pulse shadow-lg shadow-pink-400/50" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        )

      case 'minimal-mall':
        return (
          <div className="fixed inset-0 -z-10">
            {/* Minimal Clean Design */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
              {/* Clean Mall Structure */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-3/4">
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full bg-white rounded-t-3xl shadow-2xl border border-gray-200">
                  {/* Minimal Windows */}
                  <div className="absolute inset-8 grid grid-cols-6 gap-4">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-gray-100 rounded-lg border border-gray-200"
                        style={{
                          animationDelay: `${Math.random() * 3}s`,
                          animation: 'minimalGlow 6s infinite ease-in-out'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Clean Sign */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-white border-2 border-gray-300 p-6 rounded-2xl shadow-lg">
                    <h1 className="text-3xl font-bold text-gray-800 text-center">
                      MALL ONLINE ROMÂNIA
                    </h1>
                    <div className="text-sm text-gray-600 text-center mt-2">
                      Primul Mall Digital din România
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimal Accents */}
              <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full" />
              <div className="absolute top-32 right-32 w-2 h-2 bg-green-500 rounded-full" />
              <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-orange-500 rounded-full" />
            </div>
          </div>
        )

      case 'luxury-mall':
        return (
          <div className="fixed inset-0 -z-10">
            {/* Luxury Mall Design */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-yellow-800 to-orange-900">
              {/* Gold Building */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-3/4">
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full bg-gradient-to-t from-yellow-600 to-yellow-400 rounded-t-3xl shadow-2xl border-4 border-yellow-300">
                  {/* Luxury Windows */}
                  <div className="absolute inset-6 grid grid-cols-6 gap-3">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-yellow-200/50 rounded-lg border-2 border-yellow-300 shadow-lg"
                        style={{
                          animationDelay: `${Math.random() * 4}s`,
                          animation: 'luxuryShine 5s infinite ease-in-out'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Luxury Sign */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-gradient-to-r from-yellow-400 to-amber-500 border-4 border-yellow-300 p-6 rounded-2xl shadow-2xl">
                    <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
                      MALL ONLINE ROMÂNIA
                    </h1>
                    <div className="text-sm text-white/90 text-center mt-2">
                      Primul Mall Digital din România
                    </div>
                  </div>
                </div>
              </div>

              {/* Luxury Accents */}
              <div className="absolute top-10 left-10 w-6 h-6 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50" />
              <div className="absolute top-20 right-20 w-4 h-4 bg-amber-400 rounded-full animate-pulse shadow-lg shadow-amber-400/50" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-orange-400 rounded-full animate-pulse shadow-lg shadow-orange-400/50" style={{ animationDelay: '2s' }} />
            </div>
          </div>
        )

      case 'tech-mall':
        return (
          <div className="fixed inset-0 -z-10">
            {/* Tech Mall Future Design */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900">
              {/* Tech Building */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4/5 h-3/4">
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full bg-gradient-to-t from-slate-800 to-slate-600 rounded-t-3xl shadow-2xl border-2 border-cyan-400">
                  {/* Tech Panels */}
                  <div className="absolute inset-6 grid grid-cols-6 gap-2">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-lg border-2 shadow-lg ${
                          Math.random() > 0.5 
                            ? 'bg-cyan-500/20 border-cyan-400' 
                            : 'bg-blue-500/20 border-blue-400'
                        }`}
                        style={{
                          animationDelay: `${Math.random() * 3}s`,
                          animation: 'techPulse 3s infinite ease-in-out'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Tech Sign */}
                <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-500 border-2 border-cyan-300 p-6 rounded-2xl shadow-2xl shadow-cyan-500/50">
                    <h1 className="text-3xl font-bold text-white text-center drop-shadow-lg">
                      MALL ONLINE ROMÂNIA
                    </h1>
                    <div className="text-sm text-white/90 text-center mt-2">
                      Primul Mall Digital din România
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech Accents */}
              <div className="absolute top-10 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-pulse shadow-lg shadow-cyan-400/50" />
              <div className="absolute top-20 right-20 w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-lg shadow-blue-400/50" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" style={{ animationDelay: '2s' }} />

              {/* Circuit Patterns */}
              <div className="absolute top-1/3 left-8 w-32 h-1 bg-cyan-400/50 rounded-full" />
              <div className="absolute top-1/3 right-8 w-32 h-1 bg-blue-400/50 rounded-full" />
              <div className="absolute bottom-1/3 left-1/4 w-24 h-1 bg-green-400/50 rounded-full" />
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <>
      {getBackgroundStyle()}
      <style jsx>{`
        @keyframes glassShimmer {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.02); }
        }
        
        @keyframes neonFlicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes minimalGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        
        @keyframes luxuryShine {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes techPulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.03); }
        }
      `}</style>
      {children}
    </>
  )
}


