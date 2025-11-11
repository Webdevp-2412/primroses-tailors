"use client"

import { use, useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useProductStore, useCartStore } from "@/lib/store"
import { ArrowLeft, ExternalLink, Star, Check, Truck, Shield, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const products = useProductStore((state) => state.products)
  const addToCart = useCartStore((state) => state.addToCart)

  const product = products.find((p) => p.id === id)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const allImages = product ? [product.image, ...(product.images || [])] : []

  if (!product) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Header />
        <main className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-3xl font-bold text-neutral-900 mb-4">Product Not Found</h1>
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white">Back to Shop</Button>
          </Link>
        </main>
        <Footer />
      </div>
    )
  }

  const handleBuyClick = () => {
    if (product.buyLink) {
      window.open(product.buyLink, "_blank")
    } else {
      for (let i = 0; i < quantity; i++) {
        addToCart(product)
      }
      setAddedToCart(true)
      setTimeout(() => setAddedToCart(false), 2000)
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-neutral-50">
      <Header />

      <main className="container mx-auto px-6 py-8 max-w-7xl">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Shop
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            <div className="relative aspect-square bg-white rounded-xl overflow-hidden border-2 border-neutral-200 group">
              <Image
                src={allImages[currentImageIndex] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
              />
              {product.featured && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                  Featured Product
                </div>
              )}

              {allImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-6 h-6 text-neutral-900" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-6 h-6 text-neutral-900" />
                  </button>

                  {/* Image indicator dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {allImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex ? "bg-green-600 w-8" : "bg-white/60"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {allImages.length > 1 && (
              <div className="grid grid-cols-5 gap-3">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative aspect-square bg-white rounded-lg overflow-hidden border-2 transition-all ${
                      index === currentImageIndex ? "border-green-600" : "border-neutral-200 hover:border-green-400"
                    }`}
                  >
                    <Image src={img || "/placeholder.svg"} alt={`View ${index + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <div className="mb-4">
              <p className="text-sm font-semibold text-green-600 uppercase tracking-wider mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold text-neutral-900 mb-4 text-balance">{product.name}</h1>

              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-sm text-neutral-600">(4.8 stars)</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-5xl font-bold text-neutral-900">${product.price.toFixed(2)}</span>
              </div>
              <p className="text-sm text-neutral-600">
                {product.quantity > 0 ? (
                  <>
                    <span className="font-semibold text-green-600">{product.quantity} in stock</span> - Ready to ship
                  </>
                ) : (
                  <span className="font-semibold text-red-600">Out of stock</span>
                )}
              </p>
            </div>

            <div className="border-t border-b border-neutral-200 py-6 mb-6">
              <h2 className="text-xl font-bold mb-3">Description</h2>
              <p className="text-neutral-700 leading-relaxed text-pretty">{product.description}</p>
            </div>

            {product.quantity > 0 && (
              <>
                <Button
                  onClick={handleBuyClick}
                  className="w-full bg-green-600 hover:bg-green-700 text-white h-14 text-lg font-semibold shadow-lg shadow-green-600/20 mb-4"
                >
                  {product.buyLink ? (
                    <>
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Buy Now
                    </>
                  ) : addedToCart ? (
                    <>
                      <Check className="w-5 h-5 mr-2" />
                      Added to Cart!
                    </>
                  ) : (
                    <>Buy Now</>
                  )}
                </Button>

                {!product.buyLink && (
                  <Link href="/cart">
                    <Button variant="outline" className="w-full h-12 bg-transparent">
                      View Cart
                    </Button>
                  </Link>
                )}
              </>
            )}

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-white rounded-lg border border-neutral-200">
                <Truck className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <p className="text-xs font-semibold text-neutral-900">Free Shipping</p>
                <p className="text-xs text-neutral-600">On orders over $50</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-neutral-200">
                <Shield className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <p className="text-xs font-semibold text-neutral-900">Secure Payment</p>
                <p className="text-xs text-neutral-600">100% Protected</p>
              </div>
              <div className="text-center p-4 bg-white rounded-lg border border-neutral-200">
                <RefreshCw className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <p className="text-xs font-semibold text-neutral-900">Easy Returns</p>
                <p className="text-xs text-neutral-600">30-day guarantee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-3xl font-bold text-neutral-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/product/${relatedProduct.id}`}>
                  <div className="group bg-white rounded-xl overflow-hidden border-2 border-transparent hover:border-green-600 transition-all duration-300 cursor-pointer">
                    <div className="relative aspect-square bg-neutral-100">
                      <Image
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-neutral-900 mb-1 group-hover:text-green-600 transition-colors text-balance">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-xl font-bold text-neutral-900">${relatedProduct.price.toFixed(2)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
