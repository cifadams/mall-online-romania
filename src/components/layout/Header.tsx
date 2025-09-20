'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signIn, signOut } from 'next-auth/react'
import { 
  ShoppingBag, 
  Menu, 
  X, 
  User, 
  Search,
  MapPin,
  Bell,
  Heart
} from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { data: session } = useSession()

  const navigation = [
    { name: 'Acasă', href: '/' },
    { name: 'Magazine', href: '/stores' },
    { name: 'Categorii', href: '/categories' },
    { name: 'Oferte', href: '/offers' },
    { name: 'Despre', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-gray-600">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>Livrare în toată România</span>
            </div>
            <div>|</div>
            <div>Suport clienți: +40 21 123 4567</div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/newsletter" className="hover:text-primary-600">
              Newsletter
            </Link>
            <Link href="/help" className="hover:text-primary-600">
              Ajutor
            </Link>
            <div className="flex items-center space-x-2">
              <span>RO</span>
              <span>|</span>
              <span>RON</span>
            </div>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-gray-900">Mall Online</div>
                <div className="text-sm text-gray-600">România</div>
              </div>
            </Link>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Caută produse, magazine, categorii..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile search */}
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-primary-600"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Wishlist */}
            <Link href="/wishlist" className="hidden sm:flex items-center space-x-1 p-2 text-gray-600 hover:text-primary-600">
              <Heart className="h-5 w-5" />
              <span className="hidden lg:block">Lista dorințelor</span>
            </Link>

            {/* Notifications */}
            <button className="hidden sm:flex items-center space-x-1 p-2 text-gray-600 hover:text-primary-600">
              <Bell className="h-5 w-5" />
              <span className="hidden lg:block">Notificări</span>
            </button>

            {/* Cart */}
            <Link href="/cart" className="flex items-center space-x-1 p-2 text-gray-600 hover:text-primary-600">
              <ShoppingBag className="h-5 w-5" />
              <span className="hidden lg:block">Coș</span>
              <span className="bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                0
              </span>
            </Link>

            {/* User menu */}
            {session ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 p-2 text-gray-600 hover:text-primary-600">
                  <User className="h-5 w-5" />
                  <span className="hidden lg:block">{session.user?.name || 'Contul meu'}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <Link href="/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Contul meu
                    </Link>
                    <Link href="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Comenzile mele
                    </Link>
                    <Link href="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      Setări
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Deconectare
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => signIn()}
                  className="hidden sm:block px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600"
                >
                  Autentificare
                </button>
                <Link
                  href="/merchant/register"
                  className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Deschide magazin
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-primary-600"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {isSearchOpen && (
          <div className="md:hidden pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Caută produse, magazine, categorii..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 py-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t">
            <div className="py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <hr className="my-2" />
              <Link
                href="/wishlist"
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Heart className="h-4 w-4" />
                <span>Lista dorințelor</span>
              </Link>
              <Link
                href="/notifications"
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                <Bell className="h-4 w-4" />
                <span>Notificări</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}