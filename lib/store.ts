"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product, CartItem, Category, SiteSettings } from "./types"

interface ProductStore {
  products: Product[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProductsByCategory: (category: Category) => Product[]
}

interface CartStore {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getTotalPrice: () => number
  getTotalItems: () => number
}

interface AdminStore {
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

interface SettingsStore {
  settings: SiteSettings
  updateSettings: (settings: Partial<SiteSettings>) => void
  categories: Category[]
  addCategory: (category: Category) => void
  removeCategory: (category: Category) => void
}

// Initial mock products
const initialProducts: Product[] = [
  {
    id: "1",
    name: "Classic Cotton T-Shirt",
    description: "Premium quality cotton t-shirt for everyday comfort",
    price: 29.99,
    image: "/white-cotton-tshirt.jpg",
    category: "men",
    quantity: 50,
    featured: true,
  },
  {
    id: "2",
    name: "Elegant Summer Dress",
    description: "Flowing summer dress perfect for any occasion",
    price: 79.99,
    image: "/elegant-summer-dress.png",
    category: "women",
    quantity: 30,
    featured: true,
  },
  {
    id: "3",
    name: "Kids Denim Jacket",
    description: "Durable denim jacket for active children",
    price: 49.99,
    image: "/kids-denim-jacket.jpg",
    category: "children",
    quantity: 40,
  },
  {
    id: "4",
    name: "Professional Blazer",
    description: "Sharp business blazer for the modern professional",
    price: 149.99,
    image: "/professional-business-blazer.jpg",
    category: "business",
    quantity: 25,
    featured: true,
  },
  {
    id: "5",
    name: "Casual Hoodie",
    description: "Comfortable hoodie for relaxed days",
    price: 59.99,
    image: "/casual-hoodie.jpg",
    category: "men",
    quantity: 60,
  },
  {
    id: "6",
    name: "Yoga Pants",
    description: "Flexible and breathable yoga pants",
    price: 44.99,
    image: "/black-yoga-pants.jpg",
    category: "women",
    quantity: 45,
  },
  {
    id: "7",
    name: "School Uniform Set",
    description: "Complete school uniform for children",
    price: 89.99,
    image: "/school-uniform-children.jpg",
    category: "children",
    quantity: 35,
  },
  {
    id: "8",
    name: "Business Shirt",
    description: "Crisp white business shirt",
    price: 54.99,
    image: "/white-business-shirt.jpg",
    category: "business",
    quantity: 55,
  },
]

export const useProductStore = create<ProductStore>()(
  persist(
    (set, get) => ({
      products: initialProducts,
      addProduct: (product) =>
        set((state) => ({
          products: [...state.products, { ...product, id: Date.now().toString() }],
        })),
      updateProduct: (id, updatedProduct) =>
        set((state) => ({
          products: state.products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      getProductsByCategory: (category) => {
        return get().products.filter((p) => p.category === category)
      },
    }),
    {
      name: "product-storage",
    },
  ),
)

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cart: [],
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === product.id)
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item,
              ),
            }
          }
          return {
            cart: [...state.cart, { ...product, cartQuantity: 1 }],
          }
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),
      updateCartQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) => (item.id === productId ? { ...item, cartQuantity: quantity } : item)),
        })),
      clearCart: () => set({ cart: [] }),
      getTotalPrice: () => {
        return get().cart.reduce((total, item) => total + item.price * item.cartQuantity, 0)
      },
      getTotalItems: () => {
        return get().cart.reduce((total, item) => total + item.cartQuantity, 0)
      },
    }),
    {
      name: "cart-storage",
    },
  ),
)

export const useAdminStore = create<AdminStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (username, password) => {
        // Default credentials - admin/admin123
        if (username === "admin" && password === "admin123") {
          set({ isAuthenticated: true })
          return true
        }
        return false
      },
      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: "admin-auth",
    },
  ),
)

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: {
        showShopPage: true,
        showAboutPage: true,
        showWholesalePage: true,
        showContactPage: true,
        themeDark: true, // Default to dark theme like Bolt
      },
      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),
      categories: ["men", "women", "children", "business", "others"],
      addCategory: (category) =>
        set((state) => ({
          categories: [...state.categories, category],
        })),
      removeCategory: (category) =>
        set((state) => ({
          categories: state.categories.filter((c) => c !== category),
        })),
    }),
    {
      name: "site-settings",
    },
  ),
)
