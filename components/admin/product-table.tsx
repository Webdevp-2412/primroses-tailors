"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import type { Product } from "@/lib/types"
import { useProductStore } from "@/lib/store"
import { ProductForm } from "./product-form"
import Image from "next/image"

export function ProductTable() {
  const { products, deleteProduct } = useProductStore()
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id)
    }
  }

  return (
    <>
      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="text-left p-4 font-semibold text-neutral-900">Product</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Category</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Price</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Stock</th>
                <th className="text-left p-4 font-semibold text-neutral-900">Status</th>
                <th className="text-right p-4 font-semibold text-neutral-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
                        <Image
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-neutral-900">{product.name}</p>
                        <p className="text-sm text-neutral-600 line-clamp-1">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-neutral-900">${product.price.toFixed(2)}</td>
                  <td className="p-4">
                    <span
                      className={`font-semibold ${product.quantity < 10 ? "text-red-600" : product.quantity < 30 ? "text-amber-600" : "text-green-600"}`}
                    >
                      {product.quantity}
                    </span>
                  </td>
                  <td className="p-4">
                    {product.featured && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                        Featured
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingProduct(product)}
                        className="hover:bg-green-50 hover:text-green-600"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(product.id)}
                        className="hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingProduct && <ProductForm product={editingProduct} onClose={() => setEditingProduct(null)} />}
    </>
  )
}
