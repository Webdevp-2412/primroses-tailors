"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground">We'd love to hear from you</p>
        </div>

        {/* CONTACT_CARDS: Update contact information here */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-card rounded-xl border border-border p-8 text-center hover:shadow-lg transition-shadow">
            <Mail className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">Email Us</h3>
            <p className="text-muted-foreground">primrosestailors@gmail.com</p>
            <p className="text-muted-foreground">support@primroses.com</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-8 text-center hover:shadow-lg transition-shadow">
            <Phone className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">Call Us</h3>
            <p className="text-muted-foreground">+91 98XXX XXXXX</p>
            <p className="text-muted-foreground">Mon-Sat, 9AM-7PM IST</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-8 text-center hover:shadow-lg transition-shadow">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="font-bold text-foreground mb-2">Visit Us</h3>
            <p className="text-muted-foreground">Primroses Tailors</p>
            <p className="text-muted-foreground">Punjab, India</p>
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border p-8">
          <div className="flex items-center gap-3 mb-6">
            <MessageSquare className="w-8 h-8 text-green-600" />
            <h2 className="text-2xl font-bold text-foreground">Send us a Message</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
                placeholder="How can we help you?"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                placeholder="Tell us more about your inquiry..."
                rows={6}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white h-12 text-lg font-semibold"
            >
              Send Message
            </Button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  )
}
