"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useFavorites } from "@/context/FavoritesContext";
import ProductCard from "@/components/shop/ProductCard";
import Button from "@/components/common/Button";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] font-sans text-sm">Your Wishlist</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold italic leading-tight">
            Curated <span className="gold-gradient">Desires</span>
          </h1>
        </div>

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center space-y-8 py-20"
          >
            <div className="w-24 h-24 rounded-full bg-gold/5 flex items-center justify-center border border-gold/10">
              <Heart size={40} className="text-gold/60" strokeWidth={1} />
            </div>
            <p className="text-2xl font-serif italic text-foreground/60">Your wishlist is currently empty.</p>
            <Link href="/shop">
              <Button>Discover the Collection</Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {favorites.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  layout
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
