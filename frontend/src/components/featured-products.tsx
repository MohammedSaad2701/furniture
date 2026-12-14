import { useStore } from "@/lib/store"
import { useState } from "react"
import { Link } from "react-router-dom"
import { ProductCard } from "./product-card"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "All Pieces" },
  { id: "sofas", label: "Sofas" },
  { id: "chairs", label: "Chairs" },
]

export function FeaturedProducts() {
  const { products } = useStore()
  const [activeCategory, setActiveCategory] = useState("all")
  
  const featuredProducts = products.slice(0, 8)
  
  const filteredProducts = activeCategory === "all" 
    ? featuredProducts 
    : featuredProducts.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="py-24 lg:py-36 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 lg:mb-20">
          <div className="max-w-2xl">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Handcrafted
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl">
              Featured <span className="italic">Collection</span>
            </h2>
            <p className="text-muted-foreground mt-5 text-base sm:text-lg leading-relaxed">
              Explore our signature selections, each shaped with precision,
              purpose, and a timeless aesthetic.
            </p>
          </div>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category.id
                    ? "bg-charcoal text-cream"
                    : "bg-charcoal/5 text-charcoal/70 hover:bg-charcoal/10 hover:text-charcoal"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id}
              className="animate-in fade-in-0 slide-in-from-bottom-8 duration-700"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard 
                id={product.id}
                name={product.name}
                material={product.material}
                price={product.price}
                image={product.image}
                badge={product.badge as "New" | "Bestseller" | "Sale" | "Limited" | undefined}
              />
            </div>
          ))}
        </div>
        
        {/* View All Button */}
        <div className="mt-16 text-center">
          <Link 
            to="/shop/sofas"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full border border-charcoal/20 text-charcoal font-medium hover:bg-charcoal hover:text-cream hover:border-charcoal transition-all duration-300"
          >
            View All Pieces
            <svg 
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
