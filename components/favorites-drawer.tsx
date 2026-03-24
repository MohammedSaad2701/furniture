"use client"

import Image from "next/image"
import Link from "next/link"
import { X, Heart, ShoppingBag } from "lucide-react"
import { useFavorites } from "@/lib/favorites-context"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"

export function FavoritesDrawer() {
  const { favorites, removeFavorite, isOpen, setIsOpen, favoriteCount } = useFavorites()
  const { addItem } = useCart()

  const handleAddToCart = (item: typeof favorites[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      material: "",
    })
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-charcoal/40 backdrop-blur-sm z-50 transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-full max-w-md bg-cream z-50 shadow-2xl transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-terracotta" fill="currentColor" />
            <h2 className="font-serif text-xl text-charcoal">Wishlist</h2>
            <span className="text-sm text-charcoal/60">({favoriteCount})</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-charcoal" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto h-[calc(100%-180px)] p-6">
          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Heart className="h-16 w-16 text-charcoal/20 mb-4" />
              <p className="text-charcoal/60 mb-4">Your wishlist is empty</p>
              <Link
                href="/shop/sofas"
                onClick={() => setIsOpen(false)}
                className="text-terracotta hover:text-terracotta/80 transition-colors"
              >
                Start browsing
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-white rounded-xl"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-charcoal text-sm truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-charcoal/60 capitalize mt-0.5">
                      {item.category}
                    </p>
                    <p className="font-medium text-charcoal mt-1">
                      ${item.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => handleAddToCart(item)}
                        className="flex items-center gap-1 text-xs text-charcoal hover:text-terracotta transition-colors"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to cart
                      </button>
                      <span className="text-charcoal/30">|</span>
                      <button
                        onClick={() => removeFavorite(item.id)}
                        className="text-xs text-charcoal/60 hover:text-terracotta transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {favorites.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-charcoal/10 bg-cream">
            <Link
              href="/shop/sofas"
              onClick={() => setIsOpen(false)}
              className="block w-full py-3 bg-charcoal text-cream text-center rounded-full font-medium hover:bg-charcoal/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
