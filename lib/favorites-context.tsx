"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface FavoriteItem {
  id: string
  name: string
  price: number
  image: string
  category: string
}

interface FavoritesContextType {
  favorites: FavoriteItem[]
  addFavorite: (item: FavoriteItem) => void
  removeFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  toggleFavorite: (item: FavoriteItem) => void
  favoriteCount: number
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const addFavorite = useCallback((item: FavoriteItem) => {
    setFavorites((current) => {
      if (current.some((f) => f.id === item.id)) {
        return current
      }
      return [...current, item]
    })
  }, [])

  const removeFavorite = useCallback((id: string) => {
    setFavorites((current) => current.filter((item) => item.id !== id))
  }, [])

  const isFavorite = useCallback((id: string) => {
    return favorites.some((item) => item.id === id)
  }, [favorites])

  const toggleFavorite = useCallback((item: FavoriteItem) => {
    setFavorites((current) => {
      if (current.some((f) => f.id === item.id)) {
        return current.filter((f) => f.id !== item.id)
      }
      return [...current, item]
    })
  }, [])

  const favoriteCount = favorites.length

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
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
