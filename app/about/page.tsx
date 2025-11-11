import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Award, Users, Globe, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        <div className="text-center mb-16">
          {/* COMPANY_NAME: Change company name here */}
          <h1 className="text-5xl font-bold text-foreground mb-4">About Primroses Tailors</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner in premium tailored clothing for over a decade
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
            {/* COMPANY_HISTORY: Update company history here */}
            <p className="text-card-foreground leading-relaxed mb-4">
              Founded in 2014, Primroses Tailors began with a simple mission: to provide high-quality, affordable
              tailored clothing for everyone. What started as a small family business in Punjab has grown into a trusted
              name in fashion retail.
            </p>
            <p className="text-card-foreground leading-relaxed">
              Today, we serve thousands of customers worldwide, offering everything from everyday essentials to business
              attire and children's clothing.
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Mission</h2>
            {/* COMPANY_MISSION: Update company mission here */}
            <p className="text-card-foreground leading-relaxed mb-4">
              We believe that everyone deserves access to quality tailored clothing that makes them feel confident and
              comfortable. Our commitment is to source the finest materials and work with skilled tailors.
            </p>
            <p className="text-card-foreground leading-relaxed">
              We also offer wholesale solutions for businesses, helping retailers stock premium products at competitive
              prices.
            </p>
          </div>
        </div>

        {/* COMPANY_STATS: Update company statistics here */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center bg-card rounded-xl border border-border p-8">
            <Award className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-3xl font-bold text-foreground mb-2">10+</h3>
            <p className="text-muted-foreground">Years of Excellence</p>
          </div>
          <div className="text-center bg-card rounded-xl border border-border p-8">
            <Users className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-3xl font-bold text-foreground mb-2">50K+</h3>
            <p className="text-muted-foreground">Happy Customers</p>
          </div>
          <div className="text-center bg-card rounded-xl border border-border p-8">
            <Globe className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-3xl font-bold text-foreground mb-2">25+</h3>
            <p className="text-muted-foreground">Countries Served</p>
          </div>
          <div className="text-center bg-card rounded-xl border border-border p-8">
            <Heart className="w-12 h-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-3xl font-bold text-foreground mb-2">100%</h3>
            <p className="text-muted-foreground">Customer Satisfaction</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-12 text-center text-white">
          {/* COMPANY_CTA: Update call-to-action text */}
          <h2 className="text-3xl font-bold mb-4">Join the Primroses Family</h2>
          <p className="text-lg mb-8 text-green-50">
            Experience the difference that quality and care make in your wardrobe
          </p>
          <a
            href="/"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-neutral-100 transition-colors"
          >
            Shop Now
          </a>
        </div>
      </main>

      <Footer />
    </div>
  )
}
