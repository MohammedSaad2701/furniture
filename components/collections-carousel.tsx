"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"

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
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current && scrollRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        const viewportHeight = window.innerHeight
        
        // Calculate how much the section has scrolled relative to viewport
        // Starts moving slightly before entering and finishes after leaving
        if (rect.top < viewportHeight && rect.bottom > 0) {
          const totalDistance = viewportHeight + rect.height
          const currentDistance = viewportHeight - rect.top
          const progress = Math.min(Math.max(currentDistance / totalDistance, 0), 1)
          
          const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
          scrollRef.current.scrollLeft = progress * maxScroll
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    // Initial call to set position
    handleScroll()
    
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section 
      id="collections" 
      ref={containerRef} 
      className="py-24 lg:py-36 bg-background overflow-hidden"
    >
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
            Every collection unfolds a distinct narrative of artistry
            and thoughtful design.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-hidden scrollbar-hide pb-4 -mx-4 px-4"
          >
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className="flex-shrink-0 w-72 sm:w-96 group cursor-pointer transition-opacity duration-700"
              >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-lg shadow-charcoal/5">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={index < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-cream">
                    <h3 className="font-serif text-lg sm:text-xl tracking-[0.15em] text-center px-4">
                      {collection.name}
                    </h3>
                    <div className="mt-3 px-4 py-1.5 rounded-full bg-cream/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <p className="text-xs text-cream/90 tracking-wide">
                        {collection.pieces} pieces
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

