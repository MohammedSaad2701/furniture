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

  return (
    <div className="group">
      <div className="relative aspect-square bg-cream/50 rounded-2xl overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        <span className="absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-medium bg-terracotta text-cream">
          Sale
        </span>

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
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className="font-medium text-terracotta">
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

export default function SalePage() {
  const saleProducts = products.filter(p => p.badge === "Sale" || p.originalPrice)

  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-charcoal/60 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <span className="text-terracotta font-medium">Sale</span>
        </nav>

        <div className="mb-12">
          <h1 className="font-serif text-3xl lg:text-4xl text-charcoal">Sale</h1>
          <p className="text-charcoal/60 mt-2">
            Limited time offers on select pieces. Up to 30% off.
          </p>
        </div>

        {saleProducts.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {saleProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-charcoal/60">No sale items currently available.</p>
            <Link href="/shop/sofas" className="text-terracotta hover:text-terracotta/80 mt-4 inline-block">
              Browse all furniture
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
