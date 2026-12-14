import { Outlet } from "react-router-dom"
import { Navigation } from "@/components/navigation"
import { CartDrawer } from "@/components/cart-drawer"
import { CartProvider } from "@/lib/cart-context"
import { FavoritesProvider } from "@/lib/favorites-context"
import { FavoritesDrawer } from "@/components/favorites-drawer"
import { Footer } from "@/components/footer"

export default function StoreLayout() {
  return (
    <CartProvider>
      <FavoritesProvider>
        <Navigation />
        <CartDrawer />
        <FavoritesDrawer />
        <main><Outlet /></main>
        <Footer />
      </FavoritesProvider>
    </CartProvider>
  )
}
