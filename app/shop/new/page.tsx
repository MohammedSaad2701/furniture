"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { products, type Product } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"
import { Plus, Check } from "lucide-react"

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  const badgeColors = {
    New: "bg-sage text-cream",
    Bestseller: "bg-copper text-cream",
    Sale: "bg-terracotta text-cream",
    Limited: "bg-charcoal text-cream",
  }

  return (
    <div className="group">
      <div className="relative aspect-square bg-cream/50 rounded-2xl overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {product.badge && (
          <span className={cn(
            "absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-medium",
            badgeColors[product.badge]
          )}>
            {product.badge}
          </span>
        )}

        <button
          onClick={handleAddToCart}
          className={cn(
            "absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
            isAdded
              ? "bg-sage text-cream"
              : "bg-cream/90 text-charcoal opacity-0 group-hover:opacity-100 hover:bg-cream"
          )}
        >
          {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>

      <div>
        <h3 className="font-medium text-charcoal group-hover:text-terracotta transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal/60 mt-0.5">{product.description}</p>
        
        <div className="flex items-center gap-1.5 mt-3">
          {product.colors.slice(0, 4).map((color) => (
            <button
              key={color.name}
              className="w-6 h-6 rounded border border-charcoal/10 hover:scale-110 transition-transform"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-charcoal/50 ml-1">+{product.colors.length - 4}</span>
          )}
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className={cn("font-medium", product.originalPrice ? "text-terracotta" : "text-charcoal")}>
            ${product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-charcoal/40 line-through">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function NewArrivalsPage() {
  const newProducts = products.filter(p => p.badge === "New" || p.badge === "Bestseller")

  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-charcoal/60 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <span className="text-charcoal">New Arrivals</span>
        </nav>

        <div className="mb-12">
          <h1 className="font-serif text-3xl lg:text-4xl text-charcoal">New Arrivals</h1>
          <p className="text-charcoal/60 mt-2">
            The latest additions to our collection, fresh from the workshop.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {newProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
