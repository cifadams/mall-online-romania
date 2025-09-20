'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Store, MapPin, Globe, ArrowRight, ArrowLeft, Check, X } from 'lucide-react'
import { StoreCategory } from '@/types'

const STORE_CATEGORIES = [
  { value: StoreCategory.IMBRACAMINTE_LUX, label: 'Îmbrăcăminte Lux', floor: 1, icon: '👗' },
  { value: StoreCategory.ELECTRONICE_TELEFOANE, label: 'Electronice & Telefoane', floor: 2, icon: '📱' },
  { value: StoreCategory.INCALTAMINTE_GENTI, label: 'Încălțăminte & Genți', floor: 1, icon: '👠' },
  { value: StoreCategory.COSMETICE_PARFUMURI, label: 'Cosmetice & Parfumuri', floor: 1, icon: '💄' },
  { value: StoreCategory.CASA_DECORATIUNI, label: 'Casă & Decorațiuni', floor: 3, icon: '🏠' },
  { value: StoreCategory.SPORT_TIMP_LIBER, label: 'Sport & Timp Liber', floor: 4, icon: '⚽' },
  { value: StoreCategory.JUCARII_COPII, label: 'Jucării & Copii', floor: 5, icon: '🧸' },
  { value: StoreCategory.ALIMENTE_BUTIC, label: 'Alimente & Butic', floor: 0, icon: '🛒' },
  { value: StoreCategory.FARMACIE_SANATATE, label: 'Farmacie & Sănătate', floor: 0, icon: '💊' },
  { value: StoreCategory.SERVICII, label: 'Servicii', floor: 0, icon: '🔧' },
  { value: StoreCategory.RESTAURANT_CAFE, label: 'Restaurant & Cafe', floor: 0, icon: '☕' },
  { value: StoreCategory.ALTELE, label: 'Altele', floor: 0, icon: '📦' }
]

export default function StorePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    storeName: '',
    description: '',
    category: '',
    subdomain: '',
    phone: '',
    email: '',
    website: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isCheckingSubdomain, setIsCheckingSubdomain] = useState(false)
  const [subdomainStatus, setSubdomainStatus] = useState<'idle' | 'available' | 'taken' | 'invalid'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    // Check if user has completed company registration
    const companyData = sessionStorage.getItem('registration_company')
    if (!companyData) {
      router.push('/register/company')
    }
  }, [router])

  const generateSubdomain = (category: string, storeName: string) => {
    if (!category || !storeName) return ''
    
    const categoryMap: Record<string, string> = {
      [StoreCategory.IMBRACAMINTE_LUX]: 'imbracaminte-lux',
      [StoreCategory.ELECTRONICE_TELEFOANE]: 'electronice-telefoane',
      [StoreCategory.INCALTAMINTE_GENTI]: 'incaltaminte-genti',
      [StoreCategory.COSMETICE_PARFUMURI]: 'cosmetice-parfumuri',
      [StoreCategory.CASA_DECORATIUNI]: 'casa-decoratiuni',
      [StoreCategory.SPORT_TIMP_LIBER]: 'sport-timp-liber',
      [StoreCategory.JUCARII_COPII]: 'jucarii-copii',
      [StoreCategory.ALIMENTE_BUTIC]: 'alimente-butic',
      [StoreCategory.FARMACIE_SANATATE]: 'farmacie-sanatate',
      [StoreCategory.SERVICII]: 'servicii',
      [StoreCategory.RESTAURANT_CAFE]: 'restaurant-cafe',
      [StoreCategory.ALTELE]: 'altele'
    }

    const categorySlug = categoryMap[category] || 'store'
    const storeSlug = storeName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 20)

    return `${categorySlug}-${storeSlug}`
  }

  const checkSubdomainAvailability = async (subdomain: string) => {
    if (!subdomain || subdomain.length < 3) {
      setSubdomainStatus('invalid')
      return
    }

    setIsCheckingSubdomain(true)
    try {
      const response = await fetch('/api/register/store/check-subdomain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subdomain }),
      })

      const data = await response.json()
      setSubdomainStatus(data.available ? 'available' : 'taken')
    } catch (error) {
      setSubdomainStatus('invalid')
    } finally {
      setIsCheckingSubdomain(false)
    }
  }

  const handleCategoryChange = (category: string) => {
    setFormData(prev => ({ 
      ...prev, 
      category,
      subdomain: generateSubdomain(category, prev.storeName)
    }))
    setSubdomainStatus('idle')
  }

  const handleStoreNameChange = (storeName: string) => {
    setFormData(prev => ({ 
      ...prev, 
      storeName,
      subdomain: generateSubdomain(prev.category, storeName)
    }))
    setSubdomainStatus('idle')
  }

  const handleSubdomainChange = (subdomain: string) => {
    setFormData(prev => ({ ...prev, subdomain }))
    setSubdomainStatus('idle')
    
    // Debounce subdomain check
    const timeoutId = setTimeout(() => {
      if (subdomain.length >= 3) {
        checkSubdomainAvailability(subdomain)
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.storeName.trim()) {
      newErrors.storeName = 'Numele magazinului este obligatoriu'
    }

    if (!formData.category) {
      newErrors.category = 'Categoria este obligatorie'
    }

    if (!formData.subdomain.trim()) {
      newErrors.subdomain = 'Subdomeniul este obligatoriu'
    } else if (subdomainStatus === 'taken') {
      newErrors.subdomain = 'Acest subdomeniu este deja folosit'
    } else if (subdomainStatus === 'invalid') {
      newErrors.subdomain = 'Subdomeniul nu este valid'
    }

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email invalid'
    }

    if (formData.website && !/^https?:\/\/.+/.test(formData.website)) {
      newErrors.website = 'Website-ul trebuie să înceapă cu http:// sau https://'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/register/store', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push('/register/plan')
      } else {
        const error = await response.json()
        setErrors({ submit: error.message || 'A apărut o eroare' })
      }
    } catch (error) {
      setErrors({ submit: 'A apărut o eroare de conexiune' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    if (name === 'storeName') {
      handleStoreNameChange(value)
    } else if (name === 'subdomain') {
      handleSubdomainChange(value)
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleBack = () => {
    router.push('/register/company')
  }

  const selectedCategory = STORE_CATEGORIES.find(cat => cat.value === formData.category)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Store className="h-12 w-12 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Configurează magazinul tău
            </h1>
            <p className="text-gray-600">
              Alege categoria și configurează detaliile magazinului
            </p>
          </div>

          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Informații de bază</span>
              </div>
              <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  ✓
                </div>
                <span className="ml-2 text-sm font-medium text-green-600">Companie</span>
              </div>
              <div className="flex-1 h-0.5 bg-primary-600 mx-4"></div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </div>
                <span className="ml-2 text-sm font-medium text-primary-600">Magazin</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="storeName" className="block text-sm font-medium text-gray-700 mb-2">
                Numele magazinului *
              </label>
              <div className="relative">
                <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  id="storeName"
                  name="storeName"
                  value={formData.storeName}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.storeName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Numele magazinului tău"
                />
              </div>
              {errors.storeName && <p className="mt-1 text-sm text-red-600">{errors.storeName}</p>}
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descrierea magazinului
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Descrie ce vinde magazinul tău..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Categoria magazinului *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {STORE_CATEGORIES.map((category) => (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => handleCategoryChange(category.value)}
                    className={`p-4 border-2 rounded-lg text-left transition-colors ${
                      formData.category === category.value
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{category.icon}</span>
                      <div>
                        <div className="font-medium text-gray-900">{category.label}</div>
                        <div className="text-sm text-gray-500">Etajul {category.floor}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
            </div>

            {selectedCategory && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-800">
                    Magazinul tău va fi plasat pe etajul {selectedCategory.floor}
                  </span>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="subdomain" className="block text-sm font-medium text-gray-700 mb-2">
                Subdomeniul magazinului *
              </label>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="subdomain"
                    name="subdomain"
                    value={formData.subdomain}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      errors.subdomain ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="numele-magazinului"
                  />
                </div>
                <div className="text-sm text-gray-500">.mallonlineromania.ro</div>
              </div>
              
              {/* Subdomain status indicator */}
              {formData.subdomain && (
                <div className="mt-2 flex items-center space-x-2">
                  {isCheckingSubdomain ? (
                    <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                  ) : subdomainStatus === 'available' ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : subdomainStatus === 'taken' ? (
                    <X className="h-4 w-4 text-red-500" />
                  ) : null}
                  <span className={`text-sm ${
                    subdomainStatus === 'available' ? 'text-green-600' :
                    subdomainStatus === 'taken' ? 'text-red-600' :
                    subdomainStatus === 'invalid' ? 'text-red-600' :
                    'text-gray-500'
                  }`}>
                    {isCheckingSubdomain ? 'Verificare...' :
                     subdomainStatus === 'available' ? 'Disponibil' :
                     subdomainStatus === 'taken' ? 'Deja folosit' :
                     subdomainStatus === 'invalid' ? 'Invalid' :
                     'Verifică disponibilitatea'}
                  </span>
                </div>
              )}
              
              {errors.subdomain && <p className="mt-1 text-sm text-red-600">{errors.subdomain}</p>}
              <p className="mt-1 text-xs text-gray-500">
                URL-ul magazinului tău va fi: {formData.subdomain}.mallonlineromania.ro
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefon magazin
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="+40 21 123 4567"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email magazin
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="contact@magazin.ro"
                />
                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                Website magazin
              </label>
              <input
                type="url"
                id="website"
                name="website"
                value={formData.website}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  errors.website ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="https://www.magazin.ro"
              />
              {errors.website && <p className="mt-1 text-sm text-red-600">{errors.website}</p>}
            </div>

            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-sm text-red-600">{errors.submit}</p>
              </div>
            )}

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Înapoi</span>
              </button>
              <button
                type="submit"
                disabled={isLoading || subdomainStatus !== 'available'}
                className="flex-1 bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Continuă</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
