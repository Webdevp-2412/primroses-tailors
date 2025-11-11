"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useSettingsStore } from "@/lib/store"
import { Plus, Trash2, Save } from "lucide-react"
import type { Category } from "@/lib/types"

export function SiteSettingsPanel() {
  const { settings, updateSettings, categories, addCategory, removeCategory } = useSettingsStore()
  const [newCategory, setNewCategory] = useState("")
  const [saved, setSaved] = useState(false)

  const handleTogglePage = (page: keyof typeof settings) => {
    updateSettings({ [page]: !settings[page] })
  }

  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory as Category)) {
      addCategory(newCategory as Category)
      setNewCategory("")
    }
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-8">
      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">Page Visibility</h2>
        <p className="text-muted-foreground mb-6">Control which pages are visible to users on your website</p>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
            <div>
              <h3 className="font-semibold text-foreground">Shop Page</h3>
              <p className="text-sm text-muted-foreground">Main product catalog and storefront</p>
            </div>
            <button
              onClick={() => handleTogglePage("showShopPage")}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.showShopPage ? "bg-green-600" : "bg-muted"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform ${
                  settings.showShopPage ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
            <div>
              <h3 className="font-semibold text-foreground">About Us Page</h3>
              <p className="text-sm text-muted-foreground">Company information and story</p>
            </div>
            <button
              onClick={() => handleTogglePage("showAboutPage")}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.showAboutPage ? "bg-green-600" : "bg-muted"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform ${
                  settings.showAboutPage ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
            <div>
              <h3 className="font-semibold text-foreground">Wholesale Page</h3>
              <p className="text-sm text-muted-foreground">Bulk order inquiries and B2B information</p>
            </div>
            <button
              onClick={() => handleTogglePage("showWholesalePage")}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.showWholesalePage ? "bg-green-600" : "bg-muted"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform ${
                  settings.showWholesalePage ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
            <div>
              <h3 className="font-semibold text-foreground">Contact Page</h3>
              <p className="text-sm text-muted-foreground">Contact form and business details</p>
            </div>
            <button
              onClick={() => handleTogglePage("showContactPage")}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                settings.showContactPage ? "bg-green-600" : "bg-muted"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full transition-transform ${
                  settings.showContactPage ? "translate-x-7" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">Product Categories</h2>
        <p className="text-muted-foreground mb-6">Manage product categories available in your store</p>

        <div className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Enter new category name"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  handleAddCategory()
                }
              }}
              className="flex-1"
            />
            <Button onClick={handleAddCategory} className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Category
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center justify-between p-4 bg-secondary rounded-lg group">
                <div>
                  <p className="font-semibold text-foreground capitalize">{category}</p>
                  <p className="text-xs text-muted-foreground">Product Category</p>
                </div>
                <button
                  onClick={() => removeCategory(category)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                  disabled={categories.length <= 1}
                  title={categories.length <= 1 ? "Cannot remove last category" : "Remove category"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {categories.length <= 1 && (
            <p className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-950 p-3 rounded-lg">
              At least one category must remain active
            </p>
          )}
        </div>
      </div>

      <Button onClick={handleSave} className="w-full bg-green-600 hover:bg-green-700 text-white h-12">
        {saved ? (
          <>
            <Save className="w-5 h-5 mr-2" />
            Settings Saved!
          </>
        ) : (
          <>
            <Save className="w-5 h-5 mr-2" />
            Save All Settings
          </>
        )}
      </Button>
    </div>
  )
}
