import { Navigation } from "@/components/navigation"
import { CartDrawer } from "@/components/cart-drawer"
import { CartProvider } from "@/lib/cart-context"
import { FavoritesProvider } from "@/lib/favorites-context"
import { FavoritesDrawer } from "@/components/favorites-drawer"
import { Footer } from "@/components/footer"

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <FavoritesProvider>
        <Navigation />
        <CartDrawer />
        <FavoritesDrawer />
        <main>{children}</main>
        <Footer />
      </FavoritesProvider>
    </CartProvider>
  )
}
