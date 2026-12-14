import { useStore } from "./store"
import { createContext, useContext, useState, type ReactNode } from "react"

export interface FavoriteItem {
  id: string
  name: string
  price: number
  image: string
  category: string
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  toggleFavorite: (item: FavoriteItem) => void
  favoriteCount: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const { favorites, change } = useStore()
  const removeFavorite = (id: string) => change("unfavorite", id)
  const toggleFavorite = ({ id }: FavoriteItem) => change("toggle", id)
  const isFavorite = (id: string) => favorites.some(item => item.id === id)

  const favoriteCount = favorites.length

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        removeFavorite,
        isFavorite,
        toggleFavorite,
        favoriteCount,
        isOpen,
        setIsOpen,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
