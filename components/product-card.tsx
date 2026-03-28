"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/cart-context"
import { Plus, Check } from "lucide-react"

interface ProductCardProps {
  id: string
  name: string
  material: string
  price: number
  image: string
  badge?: "New" | "Limited" | "Sale" | "Bestseller"
}

export function ProductCard({
  id,
  name,
  material,
  price,
  image,
  badge,
}: ProductCardProps) {
  const { addItem } = useCart()
  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleAddToCart = () => {
    addItem({
      id,
      name,
      material,
      price,
      image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <div 
      className="group relative rounded-3xl overflow-hidden bg-card cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      {badge && (
        <span
          className={cn(
            "absolute top-5 left-5 z-10 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide",
            badge === "New" && "bg-sage text-cream",
            badge === "Limited" && "bg-terracotta text-cream",
            badge === "Sale" && "bg-copper text-cream",
            badge === "Bestseller" && "bg-copper text-cream"
          )}
        >
          {badge}
        </span>
      )}

      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className={cn(
            "object-cover transition-all duration-700",
            isHovered && "scale-105"
          )}
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-80" />
        
        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={cn(
            "absolute top-5 right-5 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
            isAdded 
              ? "bg-sage text-cream scale-110" 
              : "bg-cream/90 text-charcoal hover:bg-cream hover:scale-110",
            isHovered || isAdded 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 -translate-y-2"
          )}
        >
          {isAdded ? (
            <Check className="h-5 w-5 animate-in zoom-in-50 duration-200" />
          ) : (
            <Plus className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-serif text-lg sm:text-xl text-cream truncate">{name}</h3>
            <p className="text-cream/60 text-sm mt-1 truncate">{material}</p>
          </div>
          <p className="font-medium text-cream text-lg whitespace-nowrap">{formatPrice(price)}</p>
        </div>
        
        {/* Quick add hint */}
        <div className={cn(
          "mt-4 pt-4 border-t border-cream/10 transition-all duration-500",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        )}>
          <p className="text-cream/50 text-xs tracking-wide uppercase">
            Click + to add to cart
          </p>
        </div>
      </div>
    </div>
  )
}
