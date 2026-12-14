import { useStore } from "@/lib/store"
import { useState } from "react"
import { Link } from "react-router-dom"
import { ChevronDown, ChevronUp, Plus, Check, SlidersHorizontal, X, ArrowLeft, Heart } from "lucide-react"
import { collections, type Collection, type Product } from "@/lib/products-data"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { cn } from "@/lib/utils"

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { isFavorite, toggleFavorite } = useFavorites()
  const [isAdded, setIsAdded] = useState(false)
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
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Favorite Button */}
        <button
          aria-label={`Favorite ${product.name}`}
          aria-pressed={isProductFavorite}
          onClick={handleToggleFavorite}
          className={cn(
            "absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
            isProductFavorite
              ? "bg-terracotta text-cream"
              : "bg-cream/90 text-charcoal [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-cream"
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
            {product.badge}
          </span>
        )}

        {/* Add to Cart Button */}
        <button
          aria-label={`Add ${product.name} to cart`}
          onClick={handleAddToCart}
          className={cn(
            "absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
            isAdded
              ? "bg-sage text-cream"
              : "bg-cream/90 text-charcoal [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-cream"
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
        
        <p className="text-xs text-charcoal/65 mt-1.5">{product.features.join(" · ")}</p>

        {/* Price */}
        <div className="flex items-center gap-2 mt-3">
          <span className={cn(
            "font-medium",
            product.originalPrice ? "text-terracotta" : "text-charcoal"
          )}>
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-charcoal/40 line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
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
        aria-expanded={isOpen}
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
        aria-label={label}
        disabled={!count && !checked}
        className="peer sr-only" 
        checked={checked} 
        onChange={onChange} 
      />
      <div className={cn(
        "peer-focus-visible:ring-2 peer-disabled:opacity-30 w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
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

const priceBands = ["Under ₹10,000", "₹10,000 – ₹19,999", "₹20,000 – ₹39,999", "₹40,000 and above"]

function priceBand(price: number) {
  return priceBands[price < 10000 ? 0 : price < 20000 ? 1 : price < 40000 ? 2 : 3]
}

function attributes(product: Product) {
  return {
    Category: [product.subcategory],
    Material: [product.material],
    Price: [priceBand(product.price)],
    Color: product.colors.map(color => color.name),
    Features: product.features,
    Highlights: product.badge ? [product.badge === "Sale" ? "On sale" : product.badge] : [],
  }
}

type Group = keyof ReturnType<typeof attributes>
type Filters = Partial<Record<Group, string[]>>
const groups: Group[] = ["Category", "Material", "Price", "Color", "Features", "Highlights"]

export default function CategoryPage({ category }: { category: Collection }) {
  const { products } = useStore()
  const [filters, setFilters] = useState<Filters>({})
  const [sortBy, setSortBy] = useState("featured")
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const displayLabel = collections[category]
  const entries = products.filter(product => {
    if (category === "new") return product.badge === "New"
    if (category === "sale") return (product.originalPrice ?? 0) > product.price
    return product.category === category
  }).map(product => ({ product, values: attributes(product) }))

  // A match needs one selected value per group. Ignore a group's own
  // choices when counting its options so alternatives remain selectable.
  function matches(values: ReturnType<typeof attributes>, except?: Group) {
    return groups.every(group => group === except || !filters[group]?.length ||
      filters[group]?.some(value => values[group].includes(value)))
  }

  const filteredProducts = entries.filter(entry => matches(entry.values)).map(entry => entry.product)
  if (sortBy === "price-low") filteredProducts.sort((a, b) => a.price - b.price)
  if (sortBy === "price-high") filteredProducts.sort((a, b) => b.price - a.price)
  if (sortBy === "newest") filteredProducts.sort((a, b) => Number(b.badge === "New") - Number(a.badge === "New"))

  function toggle(group: Group, value: string) {
    setFilters(current => {
      const selected = current[group] ?? []
      return { ...current, [group]: selected.includes(value)
        ? selected.filter(item => item !== value) : [...selected, value] }
    })
  }

  const clearFilters = () => setFilters({})
  const activeFilterCount = Object.values(filters).flat().length
  const colors = new Map(entries.flatMap(({ product }) => product.colors.map(c => [c.name, c.hex] as const)))
  const sidebar = groups.map(group => {
    const available = new Set(entries.flatMap(entry => entry.values[group]))
    const options = group === "Price" ? priceBands.filter(band => available.has(band)) : [...available].sort()
    if (!options.length || (group === "Highlights" && (category === "new" || category === "sale"))) return null
    const eligible = entries.filter(entry => matches(entry.values, group))
    return (
      <FilterSection key={group} title={group}>
        <div className={group === "Color" ? "flex flex-wrap gap-3" : "space-y-3"}>
          {options.map(value => {
            const count = eligible.filter(entry => entry.values[group].includes(value)).length
            const checked = filters[group]?.includes(value) ?? false
            const onChange = () => toggle(group, value)
            if (group === "Color") return (
              <button key={value} onClick={onChange} aria-label={value} aria-pressed={checked}
                disabled={!checked && !count} title={`${value} (${count})`}
                className={cn("size-8 rounded-full ring-1 ring-charcoal/20 disabled:opacity-20",
                  checked && "ring-2 ring-charcoal ring-offset-2")}
                style={{ backgroundColor: colors.get(value) }} />
            )
            return <Checkbox key={value} label={value} checked={checked} count={count} onChange={onChange} />
          })}
        </div>
      </FilterSection>
    )
  })

  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-charcoal/60 mb-8">
          <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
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
              aria-label="Sort products"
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
            <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain px-1">
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-terracotta hover:text-terracotta/80 mb-4 transition-colors"
                >
                  Clear all filters
                </button>
              )}
              {sidebar}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="min-w-0 flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-charcoal/60">
                  {entries.length > 0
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
                    to="/shop/sofas"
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
              {sidebar}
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
