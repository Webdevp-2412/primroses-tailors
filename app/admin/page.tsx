"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ProductTable } from "@/components/admin/product-table"
import { ProductForm } from "@/components/admin/product-form"
import { CategoryManager } from "@/components/admin/category-manager"
import { SiteSettingsPanel } from "@/components/admin/site-settings-panel"
import { Plus, Package, TrendingUp, DollarSign, AlertCircle, Tag, BarChart3, Settings, LogOut } from "lucide-react"
import { useProductStore } from "@/lib/store"
import { useAdminStore } from "@/lib/store"
import { AdminLogin } from "@/components/admin/admin-login"

export default function AdminPage() {
  const [showAddForm, setShowAddForm] = useState(false)
  const [activeTab, setActiveTab] = useState<"products" | "categories" | "analytics" | "settings">("products")
  const products = useProductStore((state) => state.products)
  const isAuthenticated = useAdminStore((state) => state.isAuthenticated)
  const logout = useAdminStore((state) => state.logout)
  const router = useRouter()

  if (!isAuthenticated) {
    return <AdminLogin />
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const totalProducts = products.length
  const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0)
  const lowStockCount = products.filter((p) => p.quantity < 10).length
  const featuredCount = products.filter((p) => p.featured).length

  const categoryStats = products.reduce(
    (acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your products, categories, and site settings</p>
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
                className="border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">Total Products</p>
                <Package className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{totalProducts}</p>
              <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">Inventory Value</p>
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">${totalValue.toFixed(0)}</p>
              <p className="text-xs text-muted-foreground mt-1">Total stock value</p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">Featured Items</p>
                <TrendingUp className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{featuredCount}</p>
              <p className="text-xs text-muted-foreground mt-1">Highlighted products</p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">Low Stock Alert</p>
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{lowStockCount}</p>
              <p className="text-xs text-muted-foreground mt-1">Items below 10 units</p>
            </div>
          </div>

          <div className="flex gap-2 mb-6 border-b border-border">
            <button
              onClick={() => setActiveTab("products")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "products"
                  ? "text-green-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Package className="w-4 h-4" />
              Products
            </button>
            <button
              onClick={() => setActiveTab("categories")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "categories"
                  ? "text-green-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Tag className="w-4 h-4" />
              Categories
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "analytics"
                  ? "text-green-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Analytics
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors relative ${
                activeTab === "settings"
                  ? "text-green-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings className="w-4 h-4" />
              Site Settings
            </button>
          </div>
        </div>

        {activeTab === "products" && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Product Inventory</h2>
            <ProductTable />
          </div>
        )}

        {activeTab === "categories" && (
          <div className="mb-6">
            <CategoryManager categoryStats={categoryStats} />
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-foreground">Analytics Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-bold text-lg text-foreground mb-4">Products by Category</h3>
                <div className="space-y-3">
                  {Object.entries(categoryStats).map(([category, count]) => (
                    <div key={category} className="flex items-center justify-between">
                      <span className="capitalize text-foreground">{category}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 bg-secondary rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full"
                            style={{ width: `${(count / totalProducts) * 100}%` }}
                          />
                        </div>
                        <span className="font-bold text-foreground w-8 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-bold text-lg text-foreground mb-4">Stock Status</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                    <span className="text-foreground">Out of Stock</span>
                    <span className="font-bold text-red-600">{products.filter((p) => p.quantity === 0).length}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-950 rounded-lg">
                    <span className="text-foreground">Low Stock (&lt; 10)</span>
                    <span className="font-bold text-amber-600">{lowStockCount}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <span className="text-foreground">In Stock</span>
                    <span className="font-bold text-green-600">{products.filter((p) => p.quantity >= 10).length}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-bold text-lg text-foreground mb-4">Top Products</h3>
              <div className="space-y-3">
                {products
                  .sort((a, b) => b.price * b.quantity - a.price * a.quantity)
                  .slice(0, 5)
                  .map((product, index) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-4 p-3 hover:bg-secondary rounded-lg transition-colors"
                    >
                      <span className="text-lg font-bold text-muted-foreground w-6">#{index + 1}</span>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{product.name}</p>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground">${(product.price * product.quantity).toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">{product.quantity} units</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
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
