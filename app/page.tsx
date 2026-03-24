import { CartProvider } from "@/lib/cart-context"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedProducts } from "@/components/featured-products"
import { CollectionsCarousel } from "@/components/collections-carousel"
import { MaterialShowcase } from "@/components/material-showcase"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navigation />
        <main>
          <HeroSection />
          <FeaturedProducts />
          <CollectionsCarousel />
          <MaterialShowcase />
          <NewsletterSection />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}

//Supabase: NJuNDvVlmbbrcsRw