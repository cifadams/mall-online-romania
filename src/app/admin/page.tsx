'use client'

import { useState, useEffect } from 'react'
import { 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  DollarSign, 
  Building, 
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye
} from 'lucide-react'

interface AdminStats {
  totalMerchants: number
  totalStores: number
  totalRevenue: number
  pendingApprovals: number
  activeStores: number
  inactiveStores: number
  monthlyRevenue: number
  revenueGrowth: number
  recentRegistrations: Array<{
    id: string
    companyName: string
    email: string
    status: string
    date: string
  }>
  pendingStores: Array<{
    id: string
    storeName: string
    category: string
    merchantName: string
    status: string
    date: string
  }>
}

export default function AdminPage() {
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalMerchants: 1247,
        totalStores: 1456,
        totalRevenue: 234567,
        pendingApprovals: 23,
        activeStores: 1200,
        inactiveStores: 256,
        monthlyRevenue: 45678,
        revenueGrowth: 15.3,
        recentRegistrations: [
          {
            id: 'MERCH-001',
            companyName: 'Fashion Store SRL',
            email: 'contact@fashionstore.ro',
            status: 'Pending',
            date: '2024-11-15'
          },
          {
            id: 'MERCH-002',
            companyName: 'Tech Solutions SRL',
            email: 'info@techsolutions.ro',
            status: 'Approved',
            date: '2024-11-14'
          },
          {
            id: 'MERCH-003',
            companyName: 'Home Decor SRL',
            email: 'hello@homedecor.ro',
            status: 'Pending',
            date: '2024-11-13'
          }
        ],
        pendingStores: [
          {
            id: 'STORE-001',
            storeName: 'Fashion Boutique',
            category: 'Îmbrăcăminte Lux',
            merchantName: 'Fashion Store SRL',
            status: 'Pending Review',
            date: '2024-11-15'
          },
          {
            id: 'STORE-002',
            storeName: 'Tech Hub',
            category: 'Electronice & Tech',
            merchantName: 'Tech Solutions SRL',
            status: 'Pending Verification',
            date: '2024-11-14'
          }
        ]
      })
      setIsLoading(false)
    }, 1000)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Se încarcă panoul de administrare...</p>
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Eroare la încărcarea datelor</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Panou de Administrare</h1>
              <p className="text-gray-600">Gestionarea platformei Mall Online România</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                Raport ANAF
              </button>
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Export date
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Merchants</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalMerchants.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-green-600 font-medium">+12%</span>
              <span className="text-sm text-gray-500 ml-2">vs luna trecută</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Magazine</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalStores.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-green-600 font-medium">+8%</span>
              <span className="text-sm text-gray-500 ml-2">vs luna trecută</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Venituri totale</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalRevenue.toLocaleString()} RON</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-green-600 font-medium">+{stats.revenueGrowth}%</span>
              <span className="text-sm text-gray-500 ml-2">vs luna trecută</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Aprobări în așteptare</p>
                <p className="text-2xl font-bold text-gray-900">{stats.pendingApprovals}</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-sm text-orange-600 font-medium">Necesită atenție</span>
            </div>
          </div>
        </div>

        {/* Store Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Magazine</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-gray-700">Magazine active</span>
                </div>
                <span className="font-semibold text-gray-900">{stats.activeStores}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-gray-700">Magazine inactive</span>
                </div>
                <span className="font-semibold text-gray-900">{stats.inactiveStores}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  <span className="text-gray-700">În așteptare</span>
                </div>
                <span className="font-semibold text-gray-900">{stats.pendingApprovals}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Venituri lunare</h3>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-900 mb-2">{stats.monthlyRevenue.toLocaleString()} RON</p>
              <p className="text-green-600 font-medium">+{stats.revenueGrowth}% vs luna trecută</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Registrations */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Înregistrări recente</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {stats.recentRegistrations.map((registration) => (
                  <div key={registration.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Building className="h-5 w-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{registration.companyName}</p>
                        <p className="text-sm text-gray-600">{registration.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        registration.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {registration.status}
                      </span>
                      <p className="text-sm text-gray-600 mt-1">{registration.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <button className="w-full text-primary-600 hover:text-primary-700 font-medium">
                  Vezi toate înregistrările
                </button>
              </div>
            </div>
          </div>

          {/* Pending Stores */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Magazine în așteptare</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {stats.pendingStores.map((store) => (
                  <div key={store.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <ShoppingBag className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{store.storeName}</p>
                        <p className="text-sm text-gray-600">{store.merchantName}</p>
                        <p className="text-xs text-gray-500">{store.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        {store.status}
                      </span>
                      <p className="text-sm text-gray-600 mt-1">{store.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <button className="w-full text-primary-600 hover:text-primary-700 font-medium">
                  Vezi toate magazinele
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Acțiuni rapide</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
              <Users className="h-6 w-6 text-blue-600" />
              <div className="text-left">
                <p className="font-medium text-blue-900">Gestionează merchants</p>
                <p className="text-sm text-blue-700">Aprobă/Respinge conturi</p>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              <ShoppingBag className="h-6 w-6 text-green-600" />
              <div className="text-left">
                <p className="font-medium text-green-900">Gestionează magazine</p>
                <p className="text-sm text-green-700">Verifică și activează</p>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
              <FileText className="h-6 w-6 text-purple-600" />
              <div className="text-left">
                <p className="font-medium text-purple-900">Rapoarte ANAF</p>
                <p className="text-sm text-purple-700">Generează facturi</p>
              </div>
            </button>
            <button className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
              <TrendingUp className="h-6 w-6 text-orange-600" />
              <div className="text-left">
                <p className="font-medium text-orange-900">Analize platformă</p>
                <p className="text-sm text-orange-700">Vezi statistici</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


