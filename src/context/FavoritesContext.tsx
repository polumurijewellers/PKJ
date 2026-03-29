"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS } from "@/lib/data";

type FavoriteItem = any; // Representing a product from the database

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addToFavorites: (product: FavoriteItem) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  totalFavorites: number;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: React.ReactNode }) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem("pkj_favorites");
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error("Failed to parse favorites", error);
      }
    }
  }, []);

  const addToFavorites = (product: FavoriteItem) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.some((p) => p.id === product.id);
      if (isAlreadyFavorite) return prev;
      const updated = [...prev, product];
      localStorage.setItem("pkj_favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const removeFromFavorites = (productId: string) => {
    setFavorites((prev) => {
      const updated = prev.filter((p) => p.id !== productId);
      localStorage.setItem("pkj_favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (productId: string) => {
    return favorites.some((p) => p.id === productId);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        totalFavorites: favorites.length,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
};
