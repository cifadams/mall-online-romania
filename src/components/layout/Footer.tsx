'use client'

import Link from 'next/link'
import { 
  ShoppingBag, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter,
  Youtube,
  ArrowUp
} from 'lucide-react'
import { useState, useEffect } from 'react'

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const floors = [
    { name: 'Etajul 1', title: 'Modă & Frumusețe', href: '/floor/1' },
    { name: 'Etajul 2', title: 'Electronice & Tech', href: '/floor/2' },
    { name: 'Etajul 3', title: 'Casă & Living', href: '/floor/3' },
    { name: 'Etajul 4', title: 'Sport & Sănătate', href: '/floor/4' },
    { name: 'Etajul 5', title: 'Copii & Specialitate', href: '/floor/5' },
  ]

  const quickLinks = [
    { name: 'Despre noi', href: '/about' },
    { name: 'Cum funcționează', href: '/how-it-works' },
    { name: 'Cariere', href: '/careers' },
    { name: 'Presă', href: '/press' },
    { name: 'Blog', href: '/blog' },
  ]

  const supportLinks = [
    { name: 'Centrul de ajutor', href: '/help' },
    { name: 'Contact', href: '/contact' },
    { name: 'Livrare', href: '/shipping' },
    { name: 'Returnări', href: '/returns' },
    { name: 'Garanții', href: '/warranty' },
  ]

  const legalLinks = [
    { name: 'Termeni și condiții', href: '/terms' },
    { name: 'Politica de confidențialitate', href: '/privacy' },
    { name: 'Politica cookies', href: '/cookies' },
    { name: 'GDPR', href: '/gdpr' },
    { name: 'ANPC', href: '/anpc' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-6 w-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">Mall Online</div>
                <div className="text-sm text-gray-400">România</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Primul mall digital din România. Descoperă sute de magazine, mii de produse 
              și o experiență de cumpărături unică organizată pe 5 etaje tematice.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-4 w-4 text-primary-400" />
                <span>Strada Calea Victoriei 12, București, România</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-4 w-4 text-primary-400" />
                <span>+40 21 123 4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-4 w-4 text-primary-400" />
                <span>contact@mallonlineromania.ro</span>
              </div>
            </div>

            {/* Social media */}
            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Mall floors */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Etajele mall-ului</h3>
            <ul className="space-y-2">
              {floors.map((floor) => (
                <li key={floor.name}>
                  <Link
                    href={floor.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                  >
                    {floor.name} - {floor.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Link-uri rapide</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Suport</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter signup */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-2">Abonează-te la newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">
              Primește oferte exclusive și noutăți despre magazinele noastre.
            </p>
            <div className="flex space-x-2">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
                Abonează-te
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Mall Online România. Toate drepturile rezervate.
            </div>
            <div className="flex items-center space-x-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}