export type Category = "men" | "women" | "children" | "business" | "others"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  images?: string[] // Additional images for gallery
  category: Category
  quantity: number
  featured?: boolean
  sku?: string
  compareAtPrice?: number
  buyLink?: string // External URL for buy button
  rating?: number
  reviews?: number
}

export interface CartItem extends Product {
  cartQuantity: number
}

export interface AdminCredentials {
  username: string
  password: string
}

export interface SiteSettings {
  showShopPage: boolean
  showAboutPage: boolean
  showWholesalePage: boolean
  showContactPage: boolean
  themeDark: boolean
}
