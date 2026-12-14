import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { useLocation } from "react-router-dom"
import { ShoppingBag, Menu, X, Search, User, Heart, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useFavorites } from "@/lib/favorites-context"
import { cn } from "@/lib/utils"
import { api, useStore } from "@/lib/store"

import { collections } from "@/lib/products-data"

const navLinks = Object.entries(collections).map(([id, label]) => ({
  href: `/shop/${id}`,
  label: id === "new" ? "New" : label,
  highlight: id === "sale",
}))

export function Navigation() {
  const { pathname } = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { user } = useStore()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const { itemCount, setIsOpen } = useCart()

  const { favoriteCount, setIsOpen: setFavoritesOpen } = useFavorites()

  // Check if we're on a shop page (not homepage)
  const isShopPage = pathname !== '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSignOut = async () => {
    try {
      await api('logout', {})
      window.location.replace('/')
    } catch {
      alert('Could not sign out. Please try again.')
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled || isShopPage
          ? "bg-cream/95 backdrop-blur-xl border-b border-charcoal/5 shadow-sm"
          : "bg-transparent"
      )}

    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className={cn(
              "font-serif text-xl lg:text-2xl tracking-[0.15em] transition-colors duration-300",
              (isScrolled || isShopPage) ? "text-charcoal" : "text-cream"
            )}
          >
            FORMA
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "text-sm tracking-wide transition-all duration-300 hover:opacity-70",
                  link.highlight
                    ? "text-terracotta font-medium"
                    : (isScrolled || isShopPage)
                      ? "text-charcoal"
                      : "text-cream",
                  pathname === link.href && "font-medium underline underline-offset-4"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex transition-colors",
                (isScrolled || isShopPage) ? "text-charcoal hover:bg-charcoal/5" : "text-cream hover:bg-cream/10"
              )}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* User Menu */}
            <div className="relative" onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setShowUserMenu(false)
            }}>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "hidden sm:flex transition-colors",
                  (isScrolled || isShopPage) ? "text-charcoal hover:bg-charcoal/5" : "text-cream hover:bg-cream/10"
                )}
                onClick={() => {
                  if (user) {
                    setShowUserMenu(!showUserMenu)
                  }
                }}
                aria-label={user ? "Account" : "Sign in"}
                asChild={!user}
              >
                {user ? (
                  <User className="h-5 w-5" />
                ) : (
                  <Link to="/auth/login">
                    <User className="h-5 w-5" />
                  </Link>
                )}
              </Button>

              {/* User Dropdown */}
              {user && showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-cream/95 backdrop-blur-xl rounded-2xl shadow-xl border border-charcoal/10 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-4 border-b border-charcoal/10">
                    <p className="font-medium text-charcoal truncate">
                      {user.email.split('@')[0]}
                    </p>
                    <p className="text-sm text-charcoal/60 truncate">{user.email}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      to="/orders"
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 rounded-xl transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      My Orders
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-charcoal/70 hover:text-charcoal hover:bg-charcoal/5 rounded-xl transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "hidden sm:flex transition-colors relative",
                (isScrolled || isShopPage) ? "text-charcoal hover:bg-charcoal/5" : "text-cream hover:bg-cream/10"
              )}
              onClick={() => setFavoritesOpen(true)}
            >
              <Heart className="h-5 w-5" />
              {favoriteCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-terracotta text-cream text-[10px] font-medium flex items-center justify-center animate-in zoom-in-50 duration-200">
                  {favoriteCount}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "relative transition-colors",
                (isScrolled || isShopPage) ? "text-charcoal hover:bg-charcoal/5" : "text-cream hover:bg-cream/10"
              )}
              onClick={() => setIsOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 rounded-full bg-terracotta text-cream text-[10px] font-medium flex items-center justify-center animate-in zoom-in-50 duration-200">
                  {itemCount}
                </span>
              )}
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "lg:hidden transition-colors",
                (isScrolled || isShopPage) ? "text-charcoal hover:bg-charcoal/5" : "text-cream hover:bg-cream/10"
              )}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 right-0 bg-cream/95 backdrop-blur-xl border-b border-charcoal/10 transition-all duration-300 overflow-hidden",
          isMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col p-6 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "py-3 text-charcoal transition-colors hover:text-terracotta",
                link.highlight && "text-terracotta font-medium"
              )}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-6 pt-6 border-t border-charcoal/10">
            {user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-charcoal/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-charcoal/60" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal text-sm">
                      {user.email.split('@')[0]}
                    </p>
                    <p className="text-xs text-charcoal/60">{user.email}</p>
                    <Link to="/orders" onClick={() => setIsMenuOpen(false)}>My orders</Link>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm" aria-label="Sign out"
                  onClick={handleSignOut}
                  className="text-charcoal/60 hover:text-charcoal"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex gap-3">
                <Button asChild variant="outline" className="flex-1 rounded-full">
                  <Link to="/auth/login" onClick={() => setIsMenuOpen(false)}>
                    Sign in
                  </Link>
                </Button>
                <Button asChild className="flex-1 rounded-full bg-charcoal hover:bg-charcoal/90">
                  <Link to="/auth/sign-up" onClick={() => setIsMenuOpen(false)}>
                    Sign up
                  </Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
