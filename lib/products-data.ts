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
  selectedColor?: string
}



export const products: Product[] = [
  {
    "id": "modern-wood-bed",
    "name": "Platform Oak Bed",
    "description": "Minimalist Wooden Frame, Queen",
    "material": "Wood",
    "price": 4200,
    "image": "/images/modern_bed.png",
    "badge": "New",
    "category": "beds",
    "subcategory": "platform-beds",
    "colors": [
      {
        "name": "Natural Oak",
        "hex": "#C4A86B"
      }
    ]
  },
  {
    "id": "outdoor-patio-set",
    "name": "Rattan Patio Set",
    "description": "Weather-resistant, 3-Piece Sofa",
    "material": "Rattan",
    "price": 5490,
    "image": "/images/outdoor_patio_set.png",
    "badge": "Bestseller",
    "category": "outdoor",
    "subcategory": "outdoor-lounging",
    "colors": [
      {
        "name": "Gray",
        "hex": "#9CA3AF"
      },
      {
        "name": "White",
        "hex": "#FFFFFF"
      }
    ]
  },
  {
    "id": "3-seater-sofa",
    "name": "Dawson 3 Seater Sofa",
    "description": "Machine Washable, Feather-filled",
    "material": "Fabric",
    "price": 2897,
    "originalPrice": 3200,
    "image": "/images/3-seater-sofa.jpg",
    "badge": "Sale",
    "category": "sofas",
    "subcategory": "3-seater-sofas",
    "colors": [
      {
        "name": "Gray",
        "hex": "#9CA3AF"
      },
      {
        "name": "Cream",
        "hex": "#F5F0E8"
      }
    ]
  },
  {
    "id": "accent-chair",
    "name": "Bordeaux Accent Chair",
    "description": "Statement Piece, Curved Design",
    "material": "Velvet",
    "price": 3890,
    "image": "/images/accent-chair.jpg",
    "badge": "New",
    "category": "chairs",
    "subcategory": "accent-chairs",
    "colors": [
      {
        "name": "Burgundy",
        "hex": "#722F37"
      },
      {
        "name": "Emerald",
        "hex": "#2E5847"
      }
    ]
  },
  {
    "id": "bar-stool",
    "name": "Milano Bar Stool",
    "description": "Counter Height, Swivel Base",
    "material": "Leather",
    "price": 890,
    "image": "/images/bar-stool.jpg",
    "badge": "Bestseller",
    "category": "chairs",
    "subcategory": "bar-stools",
    "colors": [
      {
        "name": "Black",
        "hex": "#1A1A1A"
      },
      {
        "name": "Terracotta",
        "hex": "#C87941"
      }
    ]
  },
  {
    "id": "chaise-lounge",
    "name": "Meridian Chaise Lounge",
    "description": "Elegant, Extended Comfort",
    "material": "Velvet",
    "price": 3450,
    "image": "/images/chaise-lounge.jpg",
    "category": "sofas",
    "subcategory": "chaise-lounges",
    "colors": [
      {
        "name": "Beige",
        "hex": "#F5F5DC"
      },
      {
        "name": "Sage",
        "hex": "#8B9A7D"
      }
    ]
  },
  {
    "id": "cloud-sofa",
    "name": "Cloud Sofa",
    "description": "Deep Seat, Ultra Comfortable",
    "material": "Boucle",
    "price": 8950,
    "image": "/images/cloud-sofa.jpg",
    "badge": "Limited",
    "category": "sofas",
    "subcategory": "3-seater-sofas",
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F5F0E8"
      },
      {
        "name": "Charcoal",
        "hex": "#36454F"
      }
    ],
    "sizes": [
      "2 sizes available"
    ]
  },
  {
    "id": "collection-artistic",
    "name": "Ceramic Vase Collection",
    "description": "Set of 3, Artisan Made",
    "material": "Ceramic",
    "price": 290,
    "badge": "Sale",
    "originalPrice": 350,
    "image": "/images/collection-artistic.jpg",
    "category": "accessories",
    "subcategory": "decor",
    "colors": [
      {
        "name": "Terracotta",
        "hex": "#C87941"
      },
      {
        "name": "White",
        "hex": "#FFFFFF"
      }
    ]
  },
  {
    "id": "collection-cloud",
    "name": "Cloud Sideboard",
    "description": "Hand-crafted Details, Brass Hardware",
    "material": "Wood",
    "price": 2490,
    "image": "/images/collection-cloud.jpg",
    "category": "storage",
    "subcategory": "sideboards",
    "colors": [
      {
        "name": "White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Natural",
        "hex": "#D4C4A8"
      }
    ]
  },
  {
    "id": "collection-modern",
    "name": "Arc Floor Lamp",
    "description": "Adjustable Height, Dimmable",
    "material": "Brass",
    "price": 790,
    "image": "/images/collection-modern.jpg",
    "category": "accessories",
    "subcategory": "lighting",
    "colors": [
      {
        "name": "Brass",
        "hex": "#B5A642"
      },
      {
        "name": "Black",
        "hex": "#1A1A1A"
      }
    ]
  },
  {
    "id": "collection-modular",
    "name": "Modular Bookshelf System",
    "description": "Customizable, Expandable",
    "material": "Oak",
    "price": 2890,
    "image": "/images/collection-modular.jpg",
    "badge": "Bestseller",
    "category": "storage",
    "subcategory": "bookcases",
    "colors": [
      {
        "name": "Natural Oak",
        "hex": "#C4A86B"
      },
      {
        "name": "White",
        "hex": "#FFFFFF"
      }
    ]
  },
  {
    "id": "desk-chair",
    "name": "Executive Desk Chair",
    "description": "Ergonomic, Premium Comfort",
    "material": "Leather",
    "price": 3450,
    "image": "/images/desk-chair.jpg",
    "badge": "Limited",
    "category": "chairs",
    "subcategory": "desk-chairs",
    "colors": [
      {
        "name": "Cognac",
        "hex": "#9A4E1C"
      },
      {
        "name": "Black",
        "hex": "#1A1A1A"
      }
    ]
  },
  {
    "id": "dining-chair",
    "name": "Nordic Dining Chair",
    "description": "Scandinavian, Minimalist",
    "material": "Wood",
    "price": 1290,
    "image": "/images/dining-chair.jpg",
    "category": "chairs",
    "subcategory": "dining-chairs",
    "colors": [
      {
        "name": "Natural Oak",
        "hex": "#C4A86B"
      },
      {
        "name": "Black",
        "hex": "#1A1A1A"
      }
    ]
  },
  {
    "id": "hero-living-room",
    "name": "Handwoven Area Rug",
    "description": "8x10, Natural Fibers",
    "material": "Wool",
    "price": 1290,
    "badge": "New",
    "image": "/images/hero-living-room.jpg",
    "category": "accessories",
    "subcategory": "rugs",
    "colors": [
      {
        "name": "Natural",
        "hex": "#D4C4A8"
      },
      {
        "name": "Charcoal",
        "hex": "#36454F"
      }
    ]
  },
  {
    "id": "lounge-set",
    "name": "Olive Curve Lounge Set",
    "description": "Mid-Century, Comfortable",
    "material": "Leather",
    "price": 5475,
    "image": "/images/lounge-set.jpg",
    "category": "chairs",
    "subcategory": "lounge-chairs",
    "colors": [
      {
        "name": "Olive",
        "hex": "#556B2F"
      },
      {
        "name": "Cognac",
        "hex": "#9A4E1C"
      }
    ]
  },
  {
    "id": "loveseat",
    "name": "Provence Linen Loveseat",
    "description": "French-Inspired, Relaxed Fit",
    "material": "Linen",
    "price": 2890,
    "image": "/images/loveseat.jpg",
    "category": "sofas",
    "subcategory": "loveseats",
    "colors": [
      {
        "name": "Natural",
        "hex": "#D4C4A8"
      },
      {
        "name": "White",
        "hex": "#FFFFFF"
      }
    ]
  },
  {
    "id": "material-pistachio",
    "name": "Pistachio Throw Pillow",
    "description": "Ultra-soft Linen",
    "material": "Linen",
    "price": 190,
    "image": "/images/material-pistachio.jpg",
    "category": "accessories",
    "subcategory": "pillows",
    "colors": [
      {
        "name": "Sage",
        "hex": "#8B9A7D"
      },
      {
        "name": "Cream",
        "hex": "#F5F0E8"
      }
    ]
  },
  {
    "id": "modular-sectional",
    "name": "Milano Sectional",
    "description": "Deep Comfort",
    "material": "Fabric",
    "price": 3796,
    "image": "/images/modular-sectional.jpg",
    "badge": "Bestseller",
    "category": "sofas",
    "subcategory": "sectional-sofas",
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#36454F"
      },
      {
        "name": "Cream",
        "hex": "#F5F0E8"
      }
    ]
  },
  {
    "id": "nav-collection",
    "name": "Gallery Console Table",
    "description": "Narrow Profile, Perfect for Hallways",
    "material": "Walnut",
    "price": 1490,
    "image": "/images/nav-collection.jpg",
    "category": "tables",
    "subcategory": "console-tables",
    "colors": [
      {
        "name": "Walnut",
        "hex": "#5D432C"
      },
      {
        "name": "Black",
        "hex": "#1A1A1A"
      }
    ]
  },
  {
    "id": "ottoman",
    "name": "Mori Ottoman",
    "description": "Versatile, Soft Top",
    "material": "Velvet",
    "price": 890,
    "image": "/images/ottoman.jpg",
    "badge": "New",
    "category": "sofas",
    "subcategory": "footstools-ottomans",
    "colors": [
      {
        "name": "Navy",
        "hex": "#1E3A5F"
      },
      {
        "name": "Terracotta",
        "hex": "#C87941"
      }
    ]
  },
  {
    "id": "sage-lounge",
    "name": "Haven Fabric Lounge Chair",
    "description": "Deep Seat, Extra Comfortable",
    "material": "Fabric",
    "price": 2190,
    "image": "/images/sage-lounge.jpg",
    "category": "chairs",
    "subcategory": "lounge-chairs",
    "colors": [
      {
        "name": "Sage",
        "hex": "#8B9A7D"
      },
      {
        "name": "Cream",
        "hex": "#F5F0E8"
      }
    ]
  },
  {
    "id": "terracotta-chair",
    "name": "Terracotta Lounge Chair",
    "description": "Feather-filled",
    "material": "Velvet",
    "price": 5250,
    "image": "/images/terracotta-chair.jpg",
    "badge": "New",
    "category": "chairs",
    "subcategory": "lounge-chairs",
    "colors": [
      {
        "name": "Terracotta",
        "hex": "#C87941"
      },
      {
        "name": "Cream",
        "hex": "#F5F0E8"
      }
    ]
  },
  {
    "id": "verde-chair",
    "name": "Verde Modular Chair",
    "description": "Modular, Low-Profile",
    "material": "Velvet",
    "price": 4890,
    "image": "/images/verde-chair.jpg",
    "badge": "Bestseller",
    "category": "chairs",
    "subcategory": "lounge-chairs",
    "colors": [
      {
        "name": "Sage",
        "hex": "#8B9A7D"
      },
      {
        "name": "Terracotta",
        "hex": "#C87941"
      }
    ]
  }
]

export const categoryFilters: Record<string, {
  label: string
  subcategories: { id: string; label: string }[]
  materials: { id: string; label: string }[]
}> = {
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
      { id: "lounge-chairs", label: "Lounge Chairs" },
    ],
    materials: [
      { id: "velvet", label: "Velvet" },
      { id: "fabric", label: "Fabric" },
      { id: "performance", label: "Performance Fabric" },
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
      { id: "oak", label: "Oak" },
      { id: "walnut", label: "Walnut" },
      { id: "marble", label: "Marble" },
      { id: "glass", label: "Glass" },
      { id: "metal", label: "Metal" },
    ],
  },
  beds: {
    label: "Beds",
    subcategories: [
      { id: "all", label: "All Beds" },
      { id: "king-beds", label: "King Beds" },
      { id: "queen-beds", label: "Queen Beds" },
      { id: "storage-beds", label: "Storage Beds" },
      { id: "canopy-beds", label: "Canopy Beds" },
      { id: "daybeds", label: "Daybeds" },
    ],
    materials: [
      { id: "velvet", label: "Velvet" },
      { id: "wood", label: "Wood" },
      { id: "walnut", label: "Walnut" },
      { id: "metal", label: "Metal" },
      { id: "linen", label: "Linen" },
      { id: "fabric", label: "Fabric" },
    ],
  },
  storage: {
    label: "Storage",
    subcategories: [
      { id: "all", label: "All Storage" },
      { id: "bookcases", label: "Bookcases" },
      { id: "media-storage", label: "Media Storage" },
      { id: "wardrobes", label: "Wardrobes" },
      { id: "sideboards", label: "Sideboards" },
      { id: "dressers", label: "Dressers" },
    ],
    materials: [
      { id: "wood", label: "Wood" },
      { id: "oak", label: "Oak" },
      { id: "walnut", label: "Walnut" },
      { id: "maple", label: "Maple" },
      { id: "mango", label: "Mango Wood" },
    ],
  },
  outdoor: {
    label: "Outdoor",
    subcategories: [
      { id: "all", label: "All Outdoor" },
      { id: "outdoor-sofas", label: "Outdoor Sofas" },
      { id: "outdoor-dining", label: "Outdoor Dining" },
      { id: "outdoor-lounge", label: "Lounge Chairs" },
    ],
    materials: [
      { id: "teak", label: "Teak" },
      { id: "aluminum", label: "Aluminum" },
      { id: "rope", label: "Rope" },
      { id: "steel", label: "Steel" },
      { id: "cotton", label: "Cotton" },
    ],
  },
  accessories: {
    label: "Accessories",
    subcategories: [
      { id: "all", label: "All Accessories" },
      { id: "throws", label: "Throws & Blankets" },
      { id: "pillows", label: "Pillows" },
      { id: "lighting", label: "Lighting" },
      { id: "rugs", label: "Rugs" },
      { id: "decor", label: "Decor" },
      { id: "mirrors", label: "Mirrors" },
    ],
    materials: [
      { id: "wool", label: "Wool" },
      { id: "linen", label: "Linen" },
      { id: "brass", label: "Brass" },
      { id: "ceramic", label: "Ceramic" },
      { id: "rattan", label: "Rattan" },
      { id: "jute", label: "Jute" },
    ],
  },
}
