"use client"

import { useState, useEffect } from "react"
import { CategorySidebar } from "@/components/category-sidebar"
import { ProductCard } from "@/components/product-card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroBanner } from "@/components/hero-banner"
import { useProductStore } from "@/lib/store"
import type { Category } from "@/lib/types"

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all")
  const [showHero, setShowHero] = useState(true)
  const products = useProductStore((state) => state.products)

  useEffect(() => {
    setShowHero(selectedCategory === "all")
  }, [selectedCategory])

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory)

  const featuredProducts = products.filter((p) => p.featured)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {showHero && <HeroBanner />}

      <div className="flex">
        <CategorySidebar selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {showHero && featuredProducts.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">Featured Collection</h2>
                    <p className="text-muted-foreground">Handpicked items just for you</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )}

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {selectedCategory === "all"
                  ? "All Products"
                  : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Collection`}
              </h2>
              <p className="text-muted-foreground">
                Discover our premium collection of {filteredProducts.length} products
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">No products found in this category</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  )
}
