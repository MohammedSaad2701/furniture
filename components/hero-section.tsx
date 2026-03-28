import Image from "next/image"
import { Truck, Rocket, ShieldCheck } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-living-room.jpg"
          alt="Luxury living room with terracotta furniture"
          fill
          className="object-cover scale-105 animate-in zoom-out-105 duration-[2000ms]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <p className="text-cream/70 text-sm tracking-[0.3em] uppercase mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
          Crafted in India
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-cream leading-[1.1] animate-in fade-in-0 slide-in-from-bottom-8 duration-1000">
          Design furniture for{" "}
          <span className="italic block sm:inline text-cream/90">spaces that flow with life.</span>
        </h1>
        <p className="mt-8 text-cream/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed animate-in fade-in-0 slide-in-from-bottom-8 duration-1000 delay-200">
          Built to last — enduring creations for contemporary homes.
        </p>
        
        {/* CTA Button */}
        <div className="mt-10 animate-in fade-in-0 slide-in-from-bottom-8 duration-1000 delay-300">
          <a 
            href="#products" 
            className="inline-flex items-center gap-3 bg-cream text-charcoal px-8 py-4 rounded-full font-medium hover:bg-cream/90 transition-all hover:scale-105 active:scale-100"
          >
            Explore Collection
          </a>
        </div>
      </div>

      {/* Benefits Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-charcoal/40 backdrop-blur-md border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap justify-center gap-8 sm:gap-16">
          <div className="flex items-center gap-3 text-cream group">
            <div className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center group-hover:bg-cream/20 transition-colors">
              <Truck className="h-5 w-5 text-cream/80" />
            </div>
            <span className="text-sm font-medium">Free shipping</span>
          </div>
          <div className="flex items-center gap-3 text-cream group">
            <div className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center group-hover:bg-cream/20 transition-colors">
              <Rocket className="h-5 w-5 text-cream/80" />
            </div>
            <span className="text-sm font-medium">Delivered in 6 weeks</span>
          </div>
          <div className="flex items-center gap-3 text-cream group">
            <div className="w-10 h-10 rounded-full bg-cream/10 flex items-center justify-center group-hover:bg-cream/20 transition-colors">
              <ShieldCheck className="h-5 w-5 text-cream/80" />
            </div>
            <span className="text-sm font-medium">Lifetime guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
