"use client"

import { useState, useMemo } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ChevronDown, ChevronUp, Plus, Check, SlidersHorizontal, X, ArrowLeft, Heart } from "lucide-react"
import { products, categoryFilters, type Product } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { cn } from "@/lib/utils"

// Category labels for categories without specific filter configs
const categoryLabels: Record<string, string> = {
  sofas: "Sofas",
  chairs: "Chairs",
  tables: "Tables",
  beds: "Beds",
  storage: "Storage",
  outdoor: "Outdoor",
  accessories: "Accessories",
}

function toFilterId(label: string) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

function getDefaultFilterConfig(category: string, displayLabel: string) {
  const categoryProducts = products.filter((p) => p.category === category)
  const materialLabels = Array.from(
    new Set(categoryProducts.map((p) => p.material).filter(Boolean))
  )

  return {
    label: displayLabel,
    subcategories: [{ id: "all", label: `All ${displayLabel}` }],
    materials: materialLabels.map((m) => ({ id: toFilterId(m), label: m })),
  }
}

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [isAdded, setIsAdded] = useState(false)
  // color state removed
  const isProductFavorite = isFavorite(product.id)

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleFavorite({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    })
  }

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      material: product.material,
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
      {/* Image Container */}
      <div className="relative aspect-square bg-cream/50 rounded-2xl overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Favorite Button */}
        <button
          onClick={handleToggleFavorite}
          className={cn(
            "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
            isProductFavorite
              ? "bg-terracotta text-cream"
              : "bg-cream/90 text-charcoal opacity-0 group-hover:opacity-100 hover:bg-cream"
          )}
        >
          <Heart className={cn("h-4 w-4", isProductFavorite && "fill-current")} />
        </button>
        
        {/* Badge */}
        {product.badge && (
          <span className={cn(
            "absolute top-3 left-3 px-3 py-1 rounded-md text-xs font-medium",
            badgeColors[product.badge]
          )}>
            {product.badge === "Sale" ? "Set Sale" : product.badge}
          </span>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={cn(
            "absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
            isAdded
              ? "bg-sage text-cream"
              : "bg-cream/90 text-charcoal opacity-0 group-hover:opacity-100 hover:bg-cream"
          )}
        >
          {isAdded ? (
            <Check className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Product Info */}
      <div>
        <h3 className="font-medium text-charcoal group-hover:text-terracotta transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-charcoal/60 mt-0.5">{product.description}</p>
        
        {/* Colors removed per request */}

        {/* Size info */}
        {product.sizes && (
          <p className="text-xs text-charcoal/50 mt-1">{product.sizes[0]}</p>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className={cn(
            "font-medium",
            product.originalPrice ? "text-terracotta" : "text-charcoal"
          )}>
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-charcoal/40 line-through">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function FilterSection({ 
  title, 
  children, 
  defaultOpen = true 
}: { 
  title: string
  children: React.ReactNode
  defaultOpen?: boolean 
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border-b border-charcoal/10 py-5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="text-xs font-medium tracking-[0.15em] uppercase text-charcoal">
          {title}
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-charcoal/50" />
        ) : (
          <ChevronDown className="h-4 w-4 text-charcoal/50" />
        )}
      </button>
      {isOpen && (
        <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          {children}
        </div>
      )}
    </div>
  )
}

function Checkbox({ 
  label, 
  checked, 
  onChange,
  count
}: { 
  label: string
  checked: boolean
  onChange: () => void
  count?: number
}) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <input 
        type="checkbox" 
        className="sr-only" 
        checked={checked} 
        onChange={onChange} 
      />
      <div className={cn(
        "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
        checked 
          ? "bg-charcoal border-charcoal" 
          : "border-charcoal/30 group-hover:border-charcoal/50"
      )}>
        {checked && <Check className="h-3 w-3 text-cream" />}
      </div>
      <span className="text-sm text-charcoal/80 group-hover:text-charcoal transition-colors flex-1">
        {label}
      </span>
      {count !== undefined && (
        <span className="text-xs text-charcoal/40">({count})</span>
      )}
    </label>
  )
}

export default function CategoryPage() {
  const params = useParams()
  const category = params.category as string
  
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedPrices, setSelectedPrices] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("featured")
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const displayLabel = categoryLabels[category] || category.charAt(0).toUpperCase() + category.slice(1)
  const filterConfig =
    categoryFilters[category as keyof typeof categoryFilters] ||
    getDefaultFilterConfig(category, displayLabel)

  // Filter products based on selections
  const filteredProducts = useMemo(() => {
    let result = products.filter(p => p.category === category)
    
    if (selectedSubcategories.length > 0) {
      result = result.filter(p => selectedSubcategories.includes(p.subcategory))
    }
    
    if (selectedMaterials.length > 0) {
      result = result.filter(p => {
        const materialLower = p.material.toLowerCase()
        return selectedMaterials.some(filterId => {
          // Get the filter label from the config
          const filterDef = filterConfig.materials.find((mat: any) => mat.id === filterId)
          const filterLabel = filterDef?.label.toLowerCase() || filterId.toLowerCase()
          
          // Check multiple matching strategies:
          // 1. Material contains the filter ID (e.g., "velvet" in "Premium Velvet")
          // 2. Material contains the filter label
          // 3. Filter ID is contained in material (handles partial matches)
          return materialLower.includes(filterId.toLowerCase()) || 
                 materialLower.includes(filterLabel) ||
                 filterId.toLowerCase().split('-').some(word => materialLower.includes(word))
        })
      })
    }

    if (selectedColors.length > 0) {
      result = result.filter(p => p.colors.some(c => selectedColors.includes(c.name)))
    }

    if (selectedPrices.length > 0) {
      result = result.filter(p => {
        return selectedPrices.some(range => {
          if (range === "under-1000") return p.price < 1000
          if (range === "1000-2000") return p.price >= 1000 && p.price <= 2000
          if (range === "over-2000") return p.price > 2000
          return false
        })
      })
    }

    if (selectedFeatures.length > 0) {
      result = result.filter(p => p.badge && selectedFeatures.includes(p.badge))
    }

    // Sort
    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price)
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price)
    } else if (sortBy === "newest") {
      result = [...result].sort((a, b) => (a.badge === "New" ? -1 : 1))
    }

    return result
  }, [category, selectedSubcategories, selectedMaterials, selectedColors, selectedPrices, selectedFeatures, sortBy])

  // Get product counts for subcategories
  const getSubcategoryCount = (subcatId: string) => {
    if (subcatId === "all") return products.filter(p => p.category === category).length
    return products.filter(p => p.category === category && p.subcategory === subcatId).length
  }

  // Get product counts for materials
  const getMaterialCount = (materialId: string) => {
    const filterDef = filterConfig.materials.find((mat: any) => mat.id === materialId)
    const filterLabel = filterDef?.label.toLowerCase() || materialId.toLowerCase()
    
    return products.filter(p => {
      if (p.category !== category) return false
      const materialLower = p.material.toLowerCase()
      return materialLower.includes(materialId.toLowerCase()) || 
             materialLower.includes(filterLabel) ||
             materialId.toLowerCase().split('-').some(word => materialLower.includes(word))
    }).length
  }

  const getColorCount = (colorName: string) => {
    return products.filter(p => p.category === category && p.colors.some(c => c.name === colorName)).length
  }

  const getPriceCount = (range: string) => {
    return products.filter(p => {
      if (p.category !== category) return false
      if (range === "under-1000") return p.price < 1000
      if (range === "1000-2000") return p.price >= 1000 && p.price <= 2000
      if (range === "over-2000") return p.price > 2000
      return false
    }).length
  }

  const getFeatureCount = (feature: string) => {
    return products.filter(p => p.category === category && p.badge === feature).length
  }

  const toggleSubcategory = (id: string) => {
    if (id === "all") {
      setSelectedSubcategories([])
    } else {
      setSelectedSubcategories(prev => 
        prev.includes(id) 
          ? prev.filter(s => s !== id)
          : [...prev, id]
      )
    }
  }

  const toggleMaterial = (id: string) => {
    setSelectedMaterials(prev => 
      prev.includes(id) 
        ? prev.filter(m => m !== id)
        : [...prev, id]
    )
  }

  const toggleColor = (name: string) => {
    setSelectedColors(prev => prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name])
  }

  const togglePrice = (range: string) => {
    setSelectedPrices(prev => prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range])
  }

  const toggleFeature = (feature: string) => {
    setSelectedFeatures(prev => prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature])
  }

  const clearFilters = () => {
    setSelectedSubcategories([])
    setSelectedMaterials([])
    setSelectedColors([])
    setSelectedPrices([])
    setSelectedFeatures([])
  }

  const activeFilterCount = selectedSubcategories.length + selectedMaterials.length + selectedColors.length + selectedPrices.length + selectedFeatures.length

  // Get unique colors for this category
  const availableColors = useMemo(() => {
    const categoryProducts = products.filter((p) => p.category === category)
    const colorMap = new Map<string, string>()
    categoryProducts.forEach(p => p.colors.forEach(c => colorMap.set(c.name, c.hex)))
    return Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }))
  }, [category])

  const FilterSidebar = () => (
    <>
      {/* Category Filter */}
      {filterConfig.subcategories.length > 1 && (
        <FilterSection title="Category">
          {filterConfig.subcategories.map((subcat: any) => {
            const count = getSubcategoryCount(subcat.id)
            // Show "All" option always, but only show subcategories with products
            if (subcat.id !== "all" && count === 0) return null
            return (
              <Checkbox
                key={subcat.id}
                label={subcat.label}
                checked={subcat.id === "all" ? selectedSubcategories.length === 0 : selectedSubcategories.includes(subcat.id)}
                onChange={() => toggleSubcategory(subcat.id)}
                count={count}
              />
            )
          })}
        </FilterSection>
      )}

      {/* Material Filter */}
      {filterConfig.materials.length > 0 && (
        <FilterSection title="Material">
          {filterConfig.materials.map((material: any) => {
            const count = getMaterialCount(material.id)
            // Only show materials that have products
            if (count === 0) return null
            return (
              <Checkbox
                key={material.id}
                label={material.label}
                checked={selectedMaterials.includes(material.id)}
                onChange={() => toggleMaterial(material.id)}
                count={count}
              />
            )
          })}
        </FilterSection>
      )}

      {/* Price Filter */}
      <FilterSection title="Price">
        {[
          { id: "under-1000", label: "Under ₹1,000" },
          { id: "1000-2000", label: "₹1,000 - ₹2,000" },
          { id: "over-2000", label: "Over ₹2,000" }
        ].map(range => {
          const count = getPriceCount(range.id)
          if (count === 0) return null
          return (
            <Checkbox
              key={range.id}
              label={range.label}
              checked={selectedPrices.includes(range.id)}
              onChange={() => togglePrice(range.id)}
              count={count}
            />
          )
        })}
      </FilterSection>

      {/* Color Filter */}
      {availableColors.length > 0 && (
        <FilterSection title="Color">
          <div className="flex flex-wrap gap-2">
            {availableColors.map((color) => {
              const count = getColorCount(color.name)
              if (count === 0) return null
              const isSelected = selectedColors.includes(color.name)
              return (
                <button
                  key={color.name}
                  onClick={() => toggleColor(color.name)}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 transition-all group relative flex items-center justify-center cursor-pointer",
                    isSelected 
                      ? "border-charcoal scale-110" 
                      : "border-transparent ring-1 ring-charcoal/20 hover:scale-110"
                  )}
                  style={{ backgroundColor: color.hex }}
                  title={`${color.name} (${count})`}
                >
                  {isSelected && (
                    <Check className={cn(
                      "h-4 w-4", 
                      ['White', 'Cream', 'Ivory', 'Natural', 'Sand', 'Clear', 'White Marble', 'Natural Oak', 'Oak', 'White Oak'].includes(color.name) ? "text-charcoal" : "text-white"
                    )} />
                  )}
                </button>
              )
            })}
          </div>
        </FilterSection>
      )}

      {/* Features Filter */}
      <FilterSection title="Features">
        {["New", "Bestseller", "Sale", "Limited"].map(feature => {
          const count = getFeatureCount(feature)
          if (count === 0) return null
          return (
            <Checkbox
              key={feature}
              label={feature === "Sale" ? "On Sale" : feature}
              checked={selectedFeatures.includes(feature)}
              onChange={() => toggleFeature(feature)}
              count={count}
            />
          )
        })}
      </FilterSection>
    </>
  )

  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-charcoal/60 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <span className="text-charcoal capitalize">{displayLabel}</span>
        </nav>

        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl lg:text-4xl text-charcoal capitalize">
              {displayLabel}
            </h1>
            <p className="text-charcoal/60 mt-2">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          {/* Sort & Mobile Filter Toggle */}
          <div className="flex items-center gap-4">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-charcoal/20 rounded-full text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-charcoal text-cream text-xs flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-charcoal/20 rounded-full text-sm bg-transparent focus:outline-none focus:border-charcoal/40"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex gap-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-terracotta hover:text-terracotta/80 mb-4 transition-colors"
                >
                  Clear all filters
                </button>
              )}
              <FilterSidebar />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-charcoal/60">
                  {products.some((p) => p.category === category)
                    ? "No products found matching your filters."
                    : "No products in this collection yet."}
                </p>
                {activeFilterCount > 0 && (
                  <div className="mt-4">
                    <button
                      onClick={clearFilters}
                      className="text-terracotta hover:text-terracotta/80 transition-colors underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
                <div className="mt-8">
                  <Link
                    href="/shop/sofas"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-cream rounded-full hover:bg-charcoal/90 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Browse featured pieces
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div 
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-sm"
            onClick={() => setShowMobileFilters(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-cream animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between p-4 border-b border-charcoal/10">
              <h2 className="font-medium text-charcoal">Filters</h2>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-2 hover:bg-charcoal/5 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto h-[calc(100%-140px)]">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-terracotta hover:text-terracotta/80 mb-4 transition-colors"
                >
                  Clear all filters
                </button>
              )}
              <FilterSidebar />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-charcoal/10 bg-cream">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full py-3 bg-charcoal text-cream rounded-full font-medium hover:bg-charcoal/90 transition-colors"
              >
                View {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
