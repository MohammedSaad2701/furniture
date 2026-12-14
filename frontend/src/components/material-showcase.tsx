import { useState } from "react"
import { cn } from "@/lib/utils"

const materials = [
  {
    id: "verdant",
    name: "Verdant",
    description:
      "Each creation starts with carefully sourced materials, chosen for their elegance, strength, and sustainable roots. Our artisans blend age-old craftsmanship with modern refinement.",
    image: "/images/verdant-wide.jpg",
    portrait: "/images/verdant-portrait.jpg",
  },
  {
    id: "celeste",
    name: "Celeste",
    description:
      "The Celeste range embraces airy, luminous hues inspired by twilight skies. Soft textures and delicate weaves bring calm and serenity into every corner.",
    image: "/images/celeste-wide.jpg",
    portrait: "/images/celeste-portrait.jpg",
  },
  {
    id: "terra",
    name: "Terra",
    description:
      "Rich clay and ember tones define the Terra palette. These grounded shades add warmth, personality, and a striking presence to any interior.",
    image: "/images/terra-wide.jpg",
    portrait: "/images/terra-portrait.jpg",
  },
]

export function MaterialShowcase() {
  const [activeMaterial, setActiveMaterial] = useState(materials[0])
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleMaterialChange = (material: typeof materials[0]) => {
    if (material.id === activeMaterial.id) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveMaterial(material)
      setIsTransitioning(false)
    }, 300)
  }

  return (
    <section id="materials" className="relative min-h-screen overflow-hidden">
      {/* Background Images */}
      {materials.map((material) => (
        <div 
          key={material.id}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            activeMaterial.id === material.id ? "opacity-100" : "opacity-0"
          )}
        >
          <picture className="absolute inset-0 bg-[#704d34]">
            <source media="(orientation: portrait)" srcSet={material.portrait} />
            <img
              src={material.image}
              alt={material.name}
              className={cn(
                "absolute bottom-0 size-full object-cover object-[64%_center]",
                "portrait:object-center portrait:mask-t-from-75%",
                material.id === "celeste" ? "portrait:max-h-[166vw]" : "portrait:max-h-[210vw]"
              )}
            />
          </picture>
        </div>
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-xl">
          <p className="text-cream/60 text-sm tracking-[0.3em] uppercase mb-4 animate-in fade-in-0 duration-500">
            Materials
          </p>
          <h2 
            className={cn(
              "font-serif text-5xl sm:text-6xl lg:text-7xl text-cream italic transition-all duration-500",
              isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            )}
          >
            {activeMaterial.name}
          </h2>
          <p 
            className={cn(
              "text-cream/80 mt-8 text-base sm:text-lg max-w-md leading-relaxed transition-all duration-500 delay-100",
              isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
            )}
          >
            {activeMaterial.description}
          </p>
        </div>

        {/* Material Tabs */}
        <div className="flex justify-center gap-3 sm:gap-4">
          {materials.map((material) => (
            <button
              key={material.id}
              onClick={() => handleMaterialChange(material)}
              className={cn(
                "px-5 sm:px-8 py-3 sm:py-4 rounded-full text-sm font-medium transition-all duration-500 tracking-wide",
                activeMaterial.id === material.id
                  ? "bg-cream text-charcoal shadow-lg shadow-charcoal/20 scale-105"
                  : "bg-cream/10 text-cream hover:bg-cream/20 backdrop-blur-md border border-cream/10"
              )}
            >
              {material.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
