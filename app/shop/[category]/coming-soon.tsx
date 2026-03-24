"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface ComingSoonProps {
  category: string
}

export function ComingSoon({ category }: ComingSoonProps) {
  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-charcoal/60 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <span className="text-charcoal capitalize">{category}</span>
        </nav>

        <div className="flex flex-col items-center justify-center py-24 text-center">
          <h1 className="font-serif text-4xl lg:text-5xl text-charcoal capitalize mb-4">
            {category}
          </h1>
          <p className="text-charcoal/60 max-w-md mb-8">
            This collection is coming soon. Subscribe to our newsletter to be the first to know when it launches.
          </p>
          <Link
            href="/shop/sofas"
            className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-cream rounded-full hover:bg-charcoal/90 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse Available Collections
          </Link>
        </div>
      </div>
    </div>
  )
}
