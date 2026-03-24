"use client"

import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const collections = [
  {
    id: "modern-seating",
    name: "MODERN SEATING",
    pieces: 8,
    image: "/images/collection-modern.jpg",
  },
  {
    id: "modular-design",
    name: "MODULAR DESIGN",
    pieces: 6,
    image: "/images/collection-modular.jpg",
  },
  {
    id: "cloud-collection",
    name: "CLOUD COLLECTION",
    pieces: 4,
    image: "/images/collection-cloud.jpg",
  },
  {
    id: "artistic-pieces",
    name: "ARTISTIC PIECES",
    pieces: 5,
    image: "/images/collection-artistic.jpg",
  },
]

export function CollectionsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScrollButtons()
    const ref = scrollRef.current
    if (ref) {
      ref.addEventListener("scroll", checkScrollButtons)
      return () => ref.removeEventListener("scroll", checkScrollButtons)
    }
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 340
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section id="collections" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Explore
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
            Our <span className="italic">Collections</span>
          </h2>
          <p className="text-muted-foreground mt-5 max-w-lg mx-auto">
            Each collection tells a unique story of craftsmanship
            and design philosophy.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory -mx-4 px-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className="flex-shrink-0 w-72 sm:w-80 snap-start group cursor-pointer animate-in fade-in-0 slide-in-from-right-8 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg shadow-charcoal/5">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-cream">
                    <h3 className="font-serif text-lg sm:text-xl tracking-[0.15em] text-center px-4">
                      {collection.name}
                    </h3>
                    <div className="mt-3 px-4 py-1.5 rounded-full bg-cream/20 backdrop-blur-sm">
                      <p className="text-xs text-cream/90 tracking-wide">
                        {collection.pieces} pieces
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="hidden md:flex items-center justify-center gap-6 mt-10">
            <button
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                canScrollLeft 
                  ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-cream" 
                  : "border-charcoal/20 text-charcoal/20 cursor-not-allowed"
              )}
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-sm text-muted-foreground tracking-wide">
              Drag to explore
            </span>
            <button
              className={cn(
                "w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300",
                canScrollRight 
                  ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-cream" 
                  : "border-charcoal/20 text-charcoal/20 cursor-not-allowed"
              )}
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
