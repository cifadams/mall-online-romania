'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Store, Mail, ArrowRight, ExternalLink, Copy } from 'lucide-react'

export default function SuccessPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [storeData, setStoreData] = useState<any>(null)
  const [showCredentials, setShowCredentials] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Get session ID from URL params (from Stripe redirect)
    const sessionId = searchParams.get('session_id')
    
    if (sessionId) {
      // Verify payment and get store data
      fetch(`/api/register/success?session_id=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setStoreData(data.store)
          } else {
            router.push('/register')
          }
        })
        .catch(() => {
          router.push('/register')
        })
        .finally(() => {
          setIsLoading(false)
        })
    } else {
      // No session ID, redirect to register
      router.push('/register')
    }
  }, [searchParams, router])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // You could add a toast notification here
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Se procesează plata...</p>
        </div>
      </div>
    )
  }

  if (!storeData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">A apărut o eroare. Te rugăm să încerci din nou.</p>
          <Link href="/register" className="text-primary-600 hover:underline mt-4 inline-block">
            Înapoi la înregistrare
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Felicitări! Magazinul tău este activ!
            </h1>
            <p className="text-gray-600 text-lg">
              Ai finalizat cu succes înregistrarea pe Mall Online Romania
            </p>
          </div>

          {/* Store Information */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Detaliile magazinului tău</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Informații de bază</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Store className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Nume:</span>
                    <span className="font-medium">{storeData.storeName}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">Categorie:</span>
                    <span className="font-medium">{storeData.category}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">Etaj:</span>
                    <span className="font-medium">{storeData.floor}</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Acces online</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-600">URL magazin:</span>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-primary-600">
                        {storeData.subdomain}.mallonlineromania.ro
                      </span>
                      <button
                        onClick={() => copyToClipboard(`${storeData.subdomain}.mallonlineromania.ro`)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{storeData.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Credentials */}
          {storeData.credentials && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-yellow-900">Credențialele de administrare</h2>
                <button
                  onClick={() => setShowCredentials(!showCredentials)}
                  className="text-yellow-700 hover:text-yellow-800 font-medium"
                >
                  {showCredentials ? 'Ascunde' : 'Arată'}
                </button>
              </div>
              
              {showCredentials && (
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={storeData.credentials.username}
                            readOnly
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                          />
                          <button
                            onClick={() => copyToClipboard(storeData.credentials.username)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <div className="flex items-center space-x-2">
                          <input
                            type="password"
                            value={storeData.credentials.password}
                            readOnly
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                          />
                          <button
                            onClick={() => copyToClipboard(storeData.credentials.password)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <Copy className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-4">
                    <div className="flex items-start space-x-2">
                      <div className="text-yellow-600 mt-0.5">⚠️</div>
                      <div className="text-sm text-yellow-800">
                        <p className="font-medium mb-1">Important:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Salvează aceste credențiale într-un loc sigur</li>
                          <li>Schimbă parola după prima autentificare</li>
                          <li>Nu partaja aceste informații cu alții</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Next Steps */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Următorii pași</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">1. Configurează magazinul</h3>
                <p className="text-sm text-blue-800 mb-3">
                  Adaugă produse, configurează metodele de plată și personalizează aspectul magazinului.
                </p>
                <Link
                  href={`/dashboard/stores/${storeData.id}/setup`}
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <span>Începe configurarea</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">2. Vizitează magazinul</h3>
                <p className="text-sm text-green-800 mb-3">
                  Vezi cum arată magazinul tău și testează experiența clienților.
                </p>
                <a
                  href={`https://${storeData.subdomain}.mallonlineromania.ro`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
                >
                  <span>Vizitează magazinul</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-semibold text-purple-900 mb-2">3. Accesează dashboard-ul</h3>
                <p className="text-sm text-purple-800 mb-3">
                  Gestionează comenzi, vezi statistici și configurează setările.
                </p>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium"
                >
                  <span>Accesează dashboard-ul</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-900 mb-2">4. Suport și resurse</h3>
                <p className="text-sm text-yellow-800 mb-3">
                  Accesează ghidurile, tutorialele și contactează echipa de suport.
                </p>
                <Link
                  href="/help"
                  className="inline-flex items-center space-x-2 text-yellow-600 hover:text-yellow-700 font-medium"
                >
                  <span>Vezi resursele</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Welcome Email */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-6 mb-8">
            <div className="flex items-center space-x-2 mb-3">
              <Mail className="h-5 w-5 text-primary-600" />
              <h3 className="font-semibold text-primary-900">Email de bun venit</h3>
            </div>
            <p className="text-sm text-primary-800 mb-3">
              Am trimis un email de confirmare la adresa {storeData.email} cu toate detaliile 
              contului tău și instrucțiunile pentru primii pași.
            </p>
            <p className="text-xs text-primary-700">
              Dacă nu vezi email-ul în inbox, verifică și folderul de spam.
            </p>
          </div>

          {/* Support Contact */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Ai întrebări sau ai nevoie de ajutor? Echipa noastră este aici pentru tine!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Contactează suportul</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/help"
                className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Vezi ghidurile</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
