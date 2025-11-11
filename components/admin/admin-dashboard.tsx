"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ProductTable } from "@/components/admin/product-table"
import { ProductForm } from "@/components/admin/product-form"
import { CategoryManager } from "@/components/admin/category-manager"
import { SiteSettingsPanel } from "@/components/admin/site-settings-panel"
import { Plus, Package, Tag, Settings, LogOut } from "lucide-react"
import { useProductStore, useAdminStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export function AdminDashboard() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [activeTab, setActiveTab] = useState<"products" | "categories" | "settings">("products")
  const products = useProductStore((state) => state.products)
  const logout = useAdminStore((state) => state.logout)
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const totalProducts = products.length
  const categoryStats = products.reduce(
    (acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="min-h-screen bg-neutral-900">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
              <p className="text-neutral-400">Manage your products, categories, and site settings</p>
            </div>
            <div className="flex gap-3">
              {activeTab === "products" && (
                <Button
                  onClick={() => setShowAddForm(true)}
                  className="bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-600/20"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              )}
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-50 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          <div className="flex gap-2 mb-6 border-b border-neutral-700">
            <button
              onClick={() => setActiveTab("products")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "products"
                  ? "text-green-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-400"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Package className="w-4 h-4" />
              Products
            </button>
            <button
              onClick={() => setActiveTab("categories")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "categories"
                  ? "text-green-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-400"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Tag className="w-4 h-4" />
              Categories
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "settings"
                  ? "text-green-400 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-400"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <Settings className="w-4 h-4" />
              Site Settings
            </button>
          </div>
        </div>

        {activeTab === "products" && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-4">Product Inventory</h2>
            <ProductTable />
          </div>
        )}

        {activeTab === "categories" && (
          <div className="mb-6">
            <CategoryManager categoryStats={categoryStats} />
          </div>
        )}

        {activeTab === "settings" && (
          <div className="mb-6">
            <SiteSettingsPanel />
          </div>
        )}
      </main>

      <Footer />

      {showAddForm && <ProductForm onClose={() => setShowAddForm(false)} />}
    </div>
  )
}
