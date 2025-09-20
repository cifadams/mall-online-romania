// Enums
export enum StoreCategory {
  IMBRACAMINTE_LUX = 'IMBRACAMINTE_LUX',
  ELECTRONICE_TELEFOANE = 'ELECTRONICE_TELEFOANE',
  INCALTAMINTE_GENTI = 'INCALTAMINTE_GENTI',
  COSMETICE_PARFUMURI = 'COSMETICE_PARFUMURI',
  CASA_DECORATIUNI = 'CASA_DECORATIUNI',
  SPORT_TIMP_LIBER = 'SPORT_TIMP_LIBER',
  JUCARII_COPII = 'JUCARII_COPII',
  ALIMENTE_BUTIC = 'ALIMENTE_BUTIC',
  FARMACIE_SANATATE = 'FARMACIE_SANATATE',
  SERVICII = 'SERVICII',
  RESTAURANT_CAFE = 'RESTAURANT_CAFE',
  ALTELE = 'ALTELE'
}

export enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED'
}

export enum SubscriptionPlan {
  BASIC = 'BASIC',
  PREMIUM = 'PREMIUM',
  ENTERPRISE = 'ENTERPRISE'
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  CANCELED = 'CANCELED',
  INCOMPLETE = 'INCOMPLETE',
  INCOMPLETE_EXPIRED = 'INCOMPLETE_EXPIRED',
  PAST_DUE = 'PAST_DUE',
  TRIALING = 'TRIALING',
  UNPAID = 'UNPAID'
}

export enum InvoiceStatus {
  DRAFT = 'DRAFT',
  SENT = 'SENT',
  PAID = 'PAID',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED'
}

export enum AnafStatus {
  PENDING = 'PENDING',
  SUBMITTED = 'SUBMITTED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
  ERROR = 'ERROR'
}

// Main Models
export interface User {
  id: string
  email: string
  password: string
  firstName: string
  lastName: string
  companyName: string
  taxId: string
  address: string
  city: string
  county: string
  postalCode: string
  phone: string
  isActive: boolean
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
  stores?: Store[]
  subscriptions?: Subscription[]
  invoices?: Invoice[]
}

export interface Store {
  id: string
  subdomain: string
  storeName: string
  description?: string
  category: StoreCategory
  floor: number
  isActive: boolean
  isVerified: boolean
  logo?: string
  banner?: string
  phone?: string
  email?: string
  website?: string
  socialMedia?: Record<string, any>
  openingHours?: Record<string, any>
  createdAt: Date
  updatedAt: Date
  userId: string
  user?: User
  products?: Product[]
  orders?: Order[]
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  floor?: number
  parentId?: string
  parent?: Category
  children?: Category[]
  isActive: boolean
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

export interface Product {
  id: string
  name: string
  description?: string
  price: number
  comparePrice?: number
  sku?: string
  barcode?: string
  images: string[]
  isActive: boolean
  isDigital: boolean
  weight?: number
  dimensions?: Record<string, any>
  attributes?: Record<string, any>
  stock: number
  lowStockThreshold: number
  createdAt: Date
  updatedAt: Date
  storeId: string
  store?: Store
  orderItems?: OrderItem[]
}

export interface Order {
  id: string
  orderNumber: string
  total: number
  subtotal: number
  tax: number
  shipping: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod?: string
  paymentId?: string
  customerInfo: Record<string, any>
  shippingAddress: Record<string, any>
  billingAddress?: Record<string, any>
  notes?: string
  trackingNumber?: string
  shippedAt?: Date
  deliveredAt?: Date
  createdAt: Date
  updatedAt: Date
  storeId: string
  store?: Store
  orderItems?: OrderItem[]
}

export interface OrderItem {
  id: string
  quantity: number
  price: number
  total: number
  createdAt: Date
  orderId: string
  order?: Order
  productId: string
  product?: Product
}

export interface Subscription {
  id: string
  stripeId: string
  stripeCustomerId: string
  plan: SubscriptionPlan
  status: SubscriptionStatus
  priceId: string
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
  canceledAt?: Date
  trialStart?: Date
  trialEnd?: Date
  createdAt: Date
  updatedAt: Date
  userId: string
  user?: User
}

export interface Invoice {
  id: string
  invoiceId: string
  xml?: string
  status: InvoiceStatus
  anafStatus?: AnafStatus
  amount: number
  taxAmount: number
  currency: string
  issueDate: Date
  dueDate?: Date
  paidAt?: Date
  anafSubmittedAt?: Date
  createdAt: Date
  updatedAt: Date
  userId: string
  user?: User
}

// UI Types
export interface Feature {
  title: string
  description: string
  icon: string
}

export interface Stat {
  label: string
  value: string
  description: string
}

// Form Types
export interface CreateStoreData {
  subdomain: string
  storeName: string
  description?: string
  category: StoreCategory
  floor: number
  phone?: string
  email?: string
  website?: string
}

export interface CreateProductData {
  name: string
  description?: string
  price: number
  comparePrice?: number
  sku?: string
  barcode?: string
  images: string[]
  isDigital?: boolean
  weight?: number
  dimensions?: Record<string, any>
  attributes?: Record<string, any>
  stock: number
  lowStockThreshold?: number
}

export interface CreateOrderData {
  customerInfo: Record<string, any>
  shippingAddress: Record<string, any>
  billingAddress?: Record<string, any>
  notes?: string
  orderItems: {
    productId: string
    quantity: number
  }[]
}
