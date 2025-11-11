"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartItemComponent } from "@/components/cart-item"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/lib/store"
import { ArrowLeft, ShoppingBag, Package, CreditCard } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const { cart, getTotalPrice, clearCart } = useCartStore()
  const totalPrice = getTotalPrice()
  const itemCount = cart.reduce((sum, item) => sum + item.cartQuantity, 0)

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />

      <main className="container mx-auto px-6 py-8 max-w-5xl">
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue Shopping
            </Button>
          </Link>

          <h1 className="text-3xl font-bold text-neutral-900 mb-2">Shopping Cart</h1>
          <p className="text-neutral-600">
            {itemCount} {itemCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-neutral-200">
            <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-neutral-900 mb-2">Your cart is empty</h2>
            <p className="text-neutral-600 mb-6">Add some products to get started</p>
            <Link href="/">
              <Button className="bg-green-600 hover:bg-green-700 text-white">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-neutral-200 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-neutral-900 mb-4">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal ({itemCount} items)</span>
                    <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Tax</span>
                    <span className="font-semibold">Calculated at checkout</span>
                  </div>
                  <div className="border-t border-neutral-200 pt-3 flex justify-between">
                    <span className="font-bold text-lg text-neutral-900">Total</span>
                    <span className="font-bold text-2xl text-neutral-900">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white mb-3 h-12 text-base font-semibold shadow-lg shadow-green-600/20">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Proceed to Checkout
                </Button>

                <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                  Clear Cart
                </Button>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-neutral-600">
                    <Package className="w-5 h-5 text-green-600" />
                    <span>Free shipping on orders over $50</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-600">
                    <ShoppingBag className="w-5 h-5 text-green-600" />
                    <span>Easy 30-day returns</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-xs font-semibold text-amber-900 mb-1">Wholesale Inquiry?</p>
                  <p className="text-xs text-amber-700">Contact us for bulk pricing on large orders</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
