import { Navigation } from "@/components/navigation"
import { CartDrawer } from "@/components/cart-drawer"
import { CartProvider } from "@/lib/cart-context"
import { Footer } from "@/components/footer"

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <Navigation />
      <CartDrawer />
      <main>{children}</main>
      <Footer />
    </CartProvider>
  )
}
