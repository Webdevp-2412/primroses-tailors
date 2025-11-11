"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Building2, TrendingDown, Package, Clock } from "lucide-react"

export default function WholesalePage() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    quantity: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your wholesale inquiry! Our team will contact you within 24 hours.")
    setFormData({ companyName: "", contactName: "", email: "", phone: "", quantity: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4">Wholesale Solutions</h1>
          <p className="text-xl text-muted-foreground">Premium clothing at competitive wholesale prices</p>
        </div>

        {/* WHOLESALE_FEATURES: Update wholesale features here */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow">
            <TrendingDown className="w-10 h-10 mx-auto mb-3 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">Bulk Discounts</h3>
            <p className="text-sm text-muted-foreground">Save up to 40% on large orders</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow">
            <Package className="w-10 h-10 mx-auto mb-3 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">No Minimums</h3>
            <p className="text-sm text-muted-foreground">Start with any quantity</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow">
            <Clock className="w-10 h-10 mx-auto mb-3 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">Fast Shipping</h3>
            <p className="text-sm text-muted-foreground">Quick delivery worldwide</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow">
            <Building2 className="w-10 h-10 mx-auto mb-3 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">B2B Support</h3>
            <p className="text-sm text-muted-foreground">Dedicated account manager</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-3xl font-bold text-foreground mb-6">Wholesale Benefits</h2>
            {/* WHOLESALE_BENEFITS: Update wholesale benefits here */}
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Volume Pricing</p>
                  <p className="text-sm text-muted-foreground">Discounts increase with order size</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Custom Packaging</p>
                  <p className="text-sm text-muted-foreground">Brand your products with custom labels</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Flexible Payment</p>
                  <p className="text-sm text-muted-foreground">Net 30 terms for approved accounts</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">Priority Support</p>
                  <p className="text-sm text-muted-foreground">Direct line to our wholesale team</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Request a Quote</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  required
                  placeholder="Your Company"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contactName">Contact Name</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="john@company.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Estimated Quantity</Label>
                <Input
                  id="quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  placeholder="100+ units"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Additional Information</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your business and wholesale needs..."
                  rows={4}
                />
              </div>
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white h-11">
                Submit Inquiry
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
