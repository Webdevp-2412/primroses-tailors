"use client"

import { cn } from "@/lib/utils"
import type { Category } from "@/lib/types"
import { ShoppingBag } from "lucide-react"

interface CategorySidebarProps {
  selectedCategory: Category | "all"
  onSelectCategory: (category: Category | "all") => void
}

const categories: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "children", label: "Children" },
  { value: "business", label: "Business" },
  { value: "others", label: "Others" },
]

export function CategorySidebar({ selectedCategory, onSelectCategory }: CategorySidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-neutral-200 p-6 sticky top-0 h-screen overflow-y-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center">
          <ShoppingBag className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-neutral-900">StyleHub</h1>
          <p className="text-xs text-neutral-500">Premium Clothing</p>
        </div>
      </div>

      <nav className="space-y-2">
        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">Categories</p>
        {categories.map((category) => (
          <button
            key={category.value}
            onClick={() => onSelectCategory(category.value)}
            className={cn(
              "w-full text-left px-4 py-3 rounded-lg transition-all duration-200 font-medium text-sm",
              selectedCategory === category.value
                ? "bg-green-600 text-white shadow-md shadow-green-600/20"
                : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900",
            )}
          >
            {category.label}
          </button>
        ))}
      </nav>

      <div className="mt-8 p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg border border-amber-200">
        <p className="text-xs font-semibold text-amber-900 mb-1">Wholesale Available</p>
        <p className="text-xs text-amber-700">Contact us for bulk orders and special pricing</p>
      </div>
    </aside>
  )
}
