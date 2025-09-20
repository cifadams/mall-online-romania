import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, currency: string = 'RON'): string {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency: currency,
  }).format(price)
}

export function formatDate(date: Date, locale: string = 'ro-RO'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatDateTime(date: Date, locale: string = 'ro-RO'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export function generateSubdomain(businessName: string): string {
  return businessName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .substring(0, 30)
}

export function validateCUI(cui: string): boolean {
  // Basic CUI validation
  if (cui.length < 2 || cui.length > 10) return false
  if (!/^[0-9]+$/.test(cui)) return false
  return true
}

export function validateRomanianPostalCode(postalCode: string): boolean {
  return /^[0-9]{6}$/.test(postalCode)
}

export function validateRomanianPhone(phone: string): boolean {
  // Romanian phone number validation
  const cleanPhone = phone.replace(/\s+/g, '').replace(/[^\d+]/g, '')
  return /^(\+40|0)[0-9]{9}$/.test(cleanPhone)
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `ORD-${timestamp}-${random}`.toUpperCase()
}

export function generateInvoiceNumber(): string {
  const year = new Date().getFullYear()
  const month = String(new Date().getMonth() + 1).padStart(2, '0')
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `INV-${year}${month}-${random}`
}

export function calculateVAT(amount: number, vatRate: number = 19): number {
  return amount * (vatRate / 100)
}

export function calculateTotalWithVAT(amount: number, vatRate: number = 19): number {
  return amount + calculateVAT(amount, vatRate)
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export function capitalizeFirst(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function getFileExtension(filename: string): string {
  return filename.slice((filename.lastIndexOf('.') - 1 >>> 0) + 2)
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function randomId(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function getRomanianCounties(): string[] {
  return [
    'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani',
    'Brăila', 'Brașov', 'București', 'Buzău', 'Călărași', 'Caraș-Severin',
    'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
    'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș',
    'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Sălaj', 'Satu Mare',
    'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea'
  ]
}

export function getStoreCategories(): Array<{ value: string; label: string; floor: number }> {
  return [
    // Floor 1 - Fashion & Beauty
    { value: 'imbracaminte-femei', label: 'Îmbrăcăminte Femei', floor: 1 },
    { value: 'imbracaminte-barbati', label: 'Îmbrăcăminte Bărbați', floor: 1 },
    { value: 'incaltaminte', label: 'Încălțăminte', floor: 1 },
    { value: 'genti-accesorii', label: 'Genți & Accesorii', floor: 1 },
    { value: 'ceasuri-bijuterii', label: 'Ceasuri & Bijuterii', floor: 1 },
    { value: 'cosmetice-parfumuri', label: 'Cosmetice & Parfumuri', floor: 1 },
    
    // Floor 2 - Electronics & Tech
    { value: 'telefoane-tablete', label: 'Telefoane & Tablete', floor: 2 },
    { value: 'laptopuri-pc', label: 'Laptopuri & PC', floor: 2 },
    { value: 'electronice-casa', label: 'Electronice Casă', floor: 2 },
    { value: 'gaming-console', label: 'Gaming & Console', floor: 2 },
    { value: 'camere-foto', label: 'Camere & Foto', floor: 2 },
    { value: 'accesorii-tech', label: 'Accesorii Tech', floor: 2 },
    
    // Floor 3 - Home & Living
    { value: 'mobilier-casa', label: 'Mobilier Casă', floor: 3 },
    { value: 'decoratiuni', label: 'Decorațiuni', floor: 3 },
    { value: 'gradina-terasa', label: 'Grădină & Terasă', floor: 3 },
    { value: 'bucatarie-electrocasnice', label: 'Bucătărie & Electrocasnice', floor: 3 },
    { value: 'textile-casa', label: 'Textile Casă', floor: 3 },
    { value: 'iluminat', label: 'Iluminat', floor: 3 },
    
    // Floor 4 - Health, Sports & Auto
    { value: 'sport-fitness', label: 'Sport & Fitness', floor: 4 },
    { value: 'sanatate-wellness', label: 'Sănătate & Wellness', floor: 4 },
    { value: 'auto-moto', label: 'Auto & Moto', floor: 4 },
    { value: 'scule-gradinarit', label: 'Scule & Grădinărit', floor: 4 },
    { value: 'camping-outdoor', label: 'Camping & Outdoor', floor: 4 },
    { value: 'animale-companie', label: 'Animale de Companie', floor: 4 },
    
    // Floor 5 - Kids, Books & Specialty
    { value: 'copii-bebelusi', label: 'Copii & Bebeluși', floor: 5 },
    { value: 'jucarii-jocuri', label: 'Jucării & Jocuri', floor: 5 },
    { value: 'carti-muzica', label: 'Cărți & Muzică', floor: 5 },
    { value: 'hobby-colectii', label: 'Hobby & Colecții', floor: 5 },
    { value: 'servicii-profesionale', label: 'Servicii Profesionale', floor: 5 },
    { value: 'altele', label: 'Altele', floor: 5 },
  ]
}