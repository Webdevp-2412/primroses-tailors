import { Tag } from "lucide-react"

interface CategoryManagerProps {
  categoryStats: Record<string, number>
}

export function CategoryManager({ categoryStats }: CategoryManagerProps) {
  const categories = [
    { value: "men", label: "Men's Clothing", color: "bg-blue-100 text-blue-800" },
    { value: "women", label: "Women's Clothing", color: "bg-pink-100 text-pink-800" },
    { value: "children", label: "Children's Clothing", color: "bg-purple-100 text-purple-800" },
    { value: "business", label: "Business Attire", color: "bg-neutral-100 text-neutral-800" },
    { value: "others", label: "Other Items", color: "bg-amber-100 text-amber-800" },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-neutral-900">Category Management</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.value}
            className="bg-white rounded-xl border border-neutral-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}>
                  <Tag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-neutral-900">{category.label}</h3>
                  <p className="text-xs text-neutral-600 capitalize">{category.value}</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-600">Products</span>
                <span className="font-bold text-neutral-900">{categoryStats[category.value] || 0}</span>
              </div>
              <div className="w-full bg-neutral-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(10, ((categoryStats[category.value] || 0) / Object.values(categoryStats).reduce((a, b) => a + b, 0)) * 100)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
        <h3 className="font-bold text-green-900 mb-2">Categories Overview</h3>
        <p className="text-sm text-green-700">
          You have products across {Object.keys(categoryStats).length} categories. Organize your inventory by assigning
          products to appropriate categories for better customer browsing experience.
        </p>
      </div>
    </div>
  )
}
