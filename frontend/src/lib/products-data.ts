
export type ProductBadge = "New" | "Bestseller" | "Sale" | "Limited"

export interface ColorOption {
  name: string
  hex: string
}

export interface Product {
  id: string
  name: string
  description: string
  material: string
  price: number
  originalPrice?: number
  image: string
  badge?: ProductBadge
  category: string
  subcategory: string
  colors: ColorOption[]
  sizes?: string[]
  features: string[]
}

export const collections = {
  new: "New Arrivals",
  sofas: "Sofas",
  tables: "Tables",
  chairs: "Chairs",
  beds: "Beds",
  storage: "Storage",
  outdoor: "Outdoor",
  sale: "Sale",
} as const

export type Collection = keyof typeof collections
