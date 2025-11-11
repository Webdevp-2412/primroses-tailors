"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const slides = [
  {
    title: "Premium Quality Clothing",
    subtitle: "Discover our exclusive collection",
    color: "from-green-900 to-green-800",
    image: "/luxury-fashion-storefront.jpg",
  },
  {
    title: "Wholesale Solutions",
    subtitle: "Bulk orders with special pricing",
    color: "from-amber-900 to-amber-800",
    image: "/business-clothing-warehouse.jpg",
  },
  {
    title: "Latest Fashion Trends",
    subtitle: "Stay ahead with our new arrivals",
    color: "from-neutral-900 to-neutral-800",
    image: "/modern-fashion-collection.png",
  },
]

export function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative h-[500px] bg-gradient-to-b from-muted to-background overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].color} transition-all duration-1000`} />

      <div className="absolute inset-0 bg-black/20" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white z-10 max-w-4xl px-4">
          <div className="mb-6 inline-block">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
              <Sparkles className="w-5 h-5" />
              {/* COMPANY_NAME: Change company name here */}
              <span className="text-sm font-medium">Primroses Premium</span>
            </div>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 leading-tight animate-fade-in">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-100 mb-8">{slides[currentSlide].subtitle}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/">
              <Button size="lg" className="bg-white text-neutral-900 hover:bg-neutral-100 shadow-xl">
                Shop Collection
              </Button>
            </Link>
            <Link href="/wholesale">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white/10 bg-transparent"
              >
                Wholesale Inquiries
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-2 rounded-full transition-all ${i === currentSlide ? "bg-white w-8" : "bg-white/50 w-2"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 rounded-full transition-all text-white backdrop-blur-md"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 rounded-full transition-all text-white backdrop-blur-md"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}
