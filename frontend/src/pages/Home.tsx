import { ArrowDown } from "lucide-react"
import { FeaturedProducts } from "@/components/featured-products"
import { CollectionsCarousel } from "@/components/collections-carousel"
import { MaterialShowcase } from "@/components/material-showcase"
import { NewsletterSection } from "@/components/newsletter-section"

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-dvh items-end bg-charcoal text-cream">
        <picture className="absolute inset-0 -z-20">
          <source media="(orientation: portrait)" srcSet="/images/hero-portrait.jpg" />
          <img src="/images/hero-living-room.jpg" alt="" fetchPriority="high"
            className="size-full object-cover object-[60%_55%] portrait:object-center" />
        </picture>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/70 via-transparent to-black/45" />
        <div className="mx-auto w-full max-w-7xl px-6 pt-20 pb-12 sm:pb-16 lg:px-8 lg:pb-28">
          <p className="mb-5 text-xs uppercase tracking-[0.3em]">Designed in Belgium</p>
          <h1 className="font-serif text-5xl leading-[1.05] sm:text-7xl lg:text-8xl">
            Furniture for<br /><em>modern living</em>
          </h1>
          <a href="#products" className="mt-6 sm:mt-9 inline-flex items-center gap-4 rounded-full bg-cream px-7 py-4 text-sm text-charcoal hover:bg-white">
            Explore the collection <ArrowDown size={16} />
          </a>
        </div>
      </section>
      <FeaturedProducts />
      <CollectionsCarousel />
      <MaterialShowcase />
      <NewsletterSection />
    </>
  )
}
