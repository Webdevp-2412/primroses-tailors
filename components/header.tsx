"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { ShoppingCart, User, Menu, X, Home, Phone, HelpCircle, Building2 } from "lucide-react"
import { useCartStore } from "@/lib/store"
import Link from "next/link"
import Image from "next/image"

export function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems())
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="bg-background border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* COMPANY_LOGO: Company logo and name - Change here to update branding */}
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden">
                <Image src="/primroses-logo.png" alt="Primroses Tailors" fill className="object-cover" />
              </div>
              <div className="hidden sm:block">
                {/* COMPANY_NAME: Change company name here */}
                <h1 className="text-xl font-bold text-foreground">Primroses</h1>
                <p className="text-[10px] text-muted-foreground -mt-1">Premium Tailoring</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/wholesale"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Wholesale
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />

              <Link href="/admin" className="hidden sm:block">
                <Button variant="ghost" size="icon" className="relative">
                  <User className="w-5 h-5" />
                </Button>
              </Link>

              <Link href="/cart">
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {totalItems > 9 ? "9+" : totalItems}
                    </span>
                  )}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-background shadow-xl">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h2 className="text-lg font-semibold text-foreground">Menu</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="py-4 space-y-1">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full text-left px-6 py-3 text-foreground hover:bg-muted flex items-center space-x-3 transition-colors">
                  <Home className="w-5 h-5" />
                  <span>Home</span>
                </button>
              </Link>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full text-left px-6 py-3 text-foreground hover:bg-muted flex items-center space-x-3 transition-colors">
                  <HelpCircle className="w-5 h-5" />
                  <span>About Us</span>
                </button>
              </Link>
              <Link href="/wholesale" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full text-left px-6 py-3 text-foreground hover:bg-muted flex items-center space-x-3 transition-colors">
                  <Building2 className="w-5 h-5" />
                  <span>Wholesale Orders</span>
                </button>
              </Link>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full text-left px-6 py-3 text-foreground hover:bg-muted flex items-center space-x-3 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>Contact</span>
                </button>
              </Link>
              <div className="border-t border-border my-2" />
              <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full text-left px-6 py-3 text-green-600 hover:bg-green-50 dark:hover:bg-green-950 font-medium flex items-center space-x-3 transition-colors">
                  <User className="w-5 h-5" />
                  <span>Admin Panel</span>
                </button>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
