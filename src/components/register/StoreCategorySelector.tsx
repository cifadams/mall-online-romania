'use client'

import { StoreCategory } from '@/types'

interface StoreCategorySelectorProps {
  selectedCategory: StoreCategory | null
  onCategorySelect: (category: StoreCategory) => void
  error?: string
}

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

export function StoreCategorySelector({ selectedCategory, onCategorySelect, error }: StoreCategorySelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Categoria magazinului *
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {STORE_CATEGORIES.map((category) => (
          <button
            key={category.value}
            type="button"
            onClick={() => onCategorySelect(category.value)}
            className={`p-4 border-2 rounded-lg text-left transition-colors ${
              selectedCategory === category.value
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <div className="font-medium text-gray-900">{category.label}</div>
                <div className="text-sm text-gray-500">
                  {category.floor === 0 ? 'Parter' : `Etajul ${category.floor}`}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}
