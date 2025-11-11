"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Minus, Plus, Trash2 } from "lucide-react"
import type { CartItem } from "@/lib/types"
import { useCartStore } from "@/lib/store"

interface CartItemProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemProps) {
  const { updateCartQuantity, removeFromCart } = useCartStore()

  const handleIncrease = () => {
    if (item.cartQuantity < item.quantity) {
      updateCartQuantity(item.id, item.cartQuantity + 1)
    }
  }

  const handleDecrease = () => {
    if (item.cartQuantity > 1) {
      updateCartQuantity(item.id, item.cartQuantity - 1)
    }
  }

  const handleRemove = () => {
    removeFromCart(item.id)
  }

  return (
    <div className="flex gap-4 p-4 bg-card rounded-lg border border-border hover:border-green-600 transition-colors">
      <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
        <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground mb-1 truncate">{item.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">${item.price.toFixed(2)} each</p>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 border-2 border-border hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950 bg-transparent"
            onClick={handleDecrease}
            disabled={item.cartQuantity <= 1}
          >
            <Minus className="w-3 h-3 text-foreground" />
          </Button>

          <span className="w-12 text-center font-semibold text-foreground">{item.cartQuantity}</span>

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 border-2 border-border hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950 bg-transparent"
            onClick={handleIncrease}
            disabled={item.cartQuantity >= item.quantity}
          >
            <Plus className="w-3 h-3 text-foreground" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 ml-auto text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
            onClick={handleRemove}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold text-lg text-foreground">${(item.price * item.cartQuantity).toFixed(2)}</p>
        {item.cartQuantity >= item.quantity && <p className="text-xs text-amber-600 font-medium">Max available</p>}
      </div>
    </div>
  )
}
