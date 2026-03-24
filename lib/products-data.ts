"use client"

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
}

export const products: Product[] = [
  // Living Room - Sofas
  {
    id: "verde-modular-chair",
    name: "Verde Modular Chair",
    description: "Modular, Low-Profile",
    material: "Premium Velvet",
    price: 4890,
    image: "/images/verde-chair.jpg",
    badge: "Bestseller",
    category: "sofas",
    subcategory: "modular-sofas",
    colors: [
      { name: "Sage", hex: "#8B9A7D" },
      { name: "Terracotta", hex: "#C87941" },
    ],
  },
  {
    id: "terracotta-cloud-chair",
    name: "Terracotta Cloud Chair",
    description: "Machine Washable Cover, Feather-filled",
    material: "Terracotta Velvet",
    price: 5250,
    image: "/images/terracotta-chair.jpg",
    badge: "New",
    category: "sofas",
    subcategory: "lounge-chairs",
    colors: [
      { name: "Terracotta", hex: "#C87941" },
      { name: "Cream", hex: "#F5F0E8" },
    ],
  },
  {
    id: "sage-copper-lounge",
    name: "Sage Copper Lounge",
    description: "Spill-Resistant, Removable Covers",
    material: "Sage Velvet",
    price: 4675,
    image: "/images/sage-lounge.jpg",
    badge: "Limited",
    category: "chairs",
    subcategory: "lounge-chairs",
    colors: [
      { name: "Sage", hex: "#8B9A7D" },
      { name: "Charcoal", hex: "#36454F" },
    ],
  },
  {
    id: "cloud-sofa-ivory",
    name: "Cloud Sofa",
    description: "Deep Seat, Ultra Comfortable",
    material: "Ivory Bouclé",
    price: 8950,
    image: "/images/cloud-sofa.jpg",
    category: "sofas",
    subcategory: "3-seater-sofas",
    colors: [
      { name: "Ivory", hex: "#F5F0E8" },
      { name: "Charcoal", hex: "#36454F" },
      { name: "Sage", hex: "#8B9A7D" },
    ],
    sizes: ["2 sizes available"],
  },
  {
    id: "modular-sectional",
    name: "Jonathan Extended Sectional",
    description: "Modular, Low-Profile",
    material: "Performance Fabric",
    price: 3796,
    image: "/images/modular-sectional.jpg",
    badge: "Bestseller",
    category: "sofas",
    subcategory: "sectional-sofas",
    colors: [
      { name: "Cream", hex: "#F5F0E8" },
      { name: "Gray", hex: "#9CA3AF" },
    ],
  },
  {
    id: "3-seater-sofa",
    name: "Dawson 3 Seater Sofa",
    description: "Machine Washable, Feather-filled",
    material: "Premium Fabric",
    price: 2897,
    originalPrice: 3200,
    image: "/images/3-seater-sofa.jpg",
    badge: "Sale",
    category: "sofas",
    subcategory: "3-seater-sofas",
    colors: [
      { name: "Cream", hex: "#F5F0E8" },
      { name: "Gray", hex: "#9CA3AF" },
    ],
  },
  {
    id: "loveseat-sofa",
    name: "Agnes Slipcover Loveseat",
    description: "Hidden Storage, Machine Washable",
    material: "Premium Linen",
    price: 2419,
    originalPrice: 2548,
    image: "/images/loveseat.jpg",
    badge: "Sale",
    category: "sofas",
    subcategory: "loveseats",
    colors: [
      { name: "Cream", hex: "#F5F0E8" },
      { name: "Charcoal", hex: "#36454F" },
      { name: "Navy", hex: "#1E3A5F" },
    ],
    sizes: ["2 sizes available"],
  },
  {
    id: "ottoman-terracotta",
    name: "Mori Ottoman",
    description: "Versatile, Soft Top",
    material: "Terracotta Velvet",
    price: 890,
    image: "/images/ottoman.jpg",
    badge: "New",
    category: "sofas",
    subcategory: "footstools-ottomans",
    colors: [
      { name: "Terracotta", hex: "#C87941" },
      { name: "Sage", hex: "#8B9A7D" },
    ],
  },
  {
    id: "chaise-lounge",
    name: "Meridian Chaise Lounge",
    description: "Elegant, Extended Comfort",
    material: "Sage Velvet",
    price: 3450,
    image: "/images/chaise-lounge.jpg",
    category: "sofas",
    subcategory: "chaise-lounges",
    colors: [
      { name: "Sage", hex: "#8B9A7D" },
      { name: "Terracotta", hex: "#C87941" },
    ],
  },
  // Chairs
  {
    id: "burgundy-accent",
    name: "Bordeaux Accent Chair",
    description: "Statement Piece, Curved Design",
    material: "Burgundy Velvet",
    price: 3890,
    image: "/images/accent-chair.jpg",
    badge: "New",
    category: "chairs",
    subcategory: "accent-chairs",
    colors: [
      { name: "Burgundy", hex: "#722F37" },
      { name: "Emerald", hex: "#2E5847" },
    ],
  },
  {
    id: "olive-lounge",
    name: "Olive Curve Lounge",
    description: "Mid-Century, Comfortable",
    material: "Olive Leather",
    price: 5475,
    image: "/images/lounge-set.jpg",
    category: "chairs",
    subcategory: "lounge-chairs",
    colors: [
      { name: "Olive", hex: "#556B2F" },
      { name: "Cognac", hex: "#9A4E1C" },
    ],
  },
  {
    id: "oak-dining-chair",
    name: "Nordic Dining Chair",
    description: "Scandinavian, Minimalist",
    material: "Natural Linen",
    price: 1290,
    image: "/images/dining-chair.jpg",
    category: "chairs",
    subcategory: "dining-chairs",
    colors: [
      { name: "Natural", hex: "#D4C4A8" },
      { name: "Charcoal", hex: "#36454F" },
    ],
  },
  {
    id: "executive-desk-chair",
    name: "Executive Desk Chair",
    description: "Ergonomic, Premium Comfort",
    material: "Cognac Leather",
    price: 3450,
    image: "/images/desk-chair.jpg",
    badge: "Limited",
    category: "chairs",
    subcategory: "desk-chairs",
    colors: [
      { name: "Cognac", hex: "#9A4E1C" },
      { name: "Black", hex: "#1A1A1A" },
    ],
  },
  {
    id: "bar-stool-terracotta",
    name: "Milano Bar Stool",
    description: "Counter Height, Swivel Base",
    material: "Terracotta Leather",
    price: 890,
    image: "/images/bar-stool.jpg",
    badge: "New",
    category: "chairs",
    subcategory: "bar-stools",
    colors: [
      { name: "Terracotta", hex: "#C87941" },
      { name: "Black", hex: "#1A1A1A" },
    ],
  },
]

export const categoryFilters = {
  sofas: {
    label: "Sofas",
    subcategories: [
      { id: "all", label: "All Sofas" },
      { id: "modular-sofas", label: "Modular Sofas" },
      { id: "sectional-sofas", label: "Sectional Sofas" },
      { id: "3-seater-sofas", label: "3 Seater Sofas" },
      { id: "loveseats", label: "Loveseats" },
      { id: "footstools-ottomans", label: "Footstools & Ottomans" },
      { id: "chaise-lounges", label: "Chaise Lounges" },
    ],
    materials: [
      { id: "velvet", label: "Velvet" },
      { id: "fabric", label: "Fabric" },
      { id: "performance-fabric", label: "Performance Fabric" },
      { id: "leather", label: "Leather" },
      { id: "boucle", label: "Bouclé" },
      { id: "linen", label: "Linen" },
    ],
  },
  chairs: {
    label: "Chairs",
    subcategories: [
      { id: "all", label: "All Chairs" },
      { id: "lounge-chairs", label: "Lounge Chairs" },
      { id: "accent-chairs", label: "Accent Chairs" },
      { id: "armchairs", label: "Armchairs" },
      { id: "dining-chairs", label: "Dining Chairs" },
      { id: "bar-stools", label: "Bar Stools" },
      { id: "desk-chairs", label: "Desk Chairs" },
    ],
    materials: [
      { id: "velvet", label: "Velvet" },
      { id: "leather", label: "Leather" },
      { id: "fabric", label: "Fabric" },
      { id: "linen", label: "Linen" },
    ],
  },
  tables: {
    label: "Tables",
    subcategories: [
      { id: "all", label: "All Tables" },
      { id: "dining-tables", label: "Dining Tables" },
      { id: "coffee-tables", label: "Coffee Tables" },
      { id: "side-tables", label: "Side Tables" },
      { id: "console-tables", label: "Console Tables" },
    ],
    materials: [
      { id: "wood", label: "Wood" },
      { id: "marble", label: "Marble" },
      { id: "glass", label: "Glass" },
      { id: "metal", label: "Metal" },
    ],
  },
}
