"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import type { Product } from "@/lib/types"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const handleBuy = () => {
    if (product.buyLink) {
      window.open(product.buyLink, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group bg-card rounded-xl overflow-hidden border-2 border-transparent hover:border-green-600 transition-all duration-300 hover:shadow-xl hover:shadow-green-600/10 cursor-pointer">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {product.featured && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Featured
            </div>
          )}
          {product.quantity < 10 && (
            <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Low Stock
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="mb-3">
            <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-green-600 transition-colors text-balance">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 text-pretty">{product.description}</p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-foreground">${product.price.toFixed(2)}</p>
              <p className="text-xs text-muted-foreground">{product.quantity} in stock</p>
            </div>

            {product.buyLink && (
              <Button
                onClick={(e) => {
                  e.preventDefault()
                  handleBuy()
                }}
                disabled={product.quantity === 0}
                className="bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-600/20 hover:shadow-lg hover:shadow-green-600/30 transition-all duration-200"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Buy
              </Button>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
