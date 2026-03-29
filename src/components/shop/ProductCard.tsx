"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Camera, Heart } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useCurrency } from "@/context/CurrencyContext";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  material: string;
  isNew?: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const { formatPrice } = useCurrency();
  
  const favorite = isFavorite(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative flex flex-col"
    >
      {/* ... image container ... */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#111] mb-4">
        {product.isNew && (
          <span className="absolute top-4 left-4 z-10 bg-gold text-black text-[10px] uppercase font-bold tracking-widest px-3 py-1">
            New Arrival
          </span>
        )}
        
        <Link href={`/shop/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          />
        </Link>

        {/* Action Buttons Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex flex-col space-y-2">
          <Link href={`/try-on?item=${product.id}`}>
            <button className="w-full bg-background/60 backdrop-blur-md border border-gold/40 text-gold py-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-gold hover:text-black transition-all flex items-center justify-center space-x-2">
              <Camera size={14} />
              <span>Virtual Try-On</span>
            </button>
          </Link>
          <div className="flex space-x-2">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-gold text-black py-2 text-[10px] uppercase tracking-[0.2em] font-bold hover:opacity-90 transition-all flex items-center justify-center space-x-2"
            >
              <ShoppingBag size={14} />
              <span>Add to Cart</span>
            </button>
            <button 
              onClick={() => favorite ? removeFromFavorites(product.id) : addToFavorites(product)}
              className="w-10 h-10 bg-background/60 backdrop-blur-md border border-foreground/20 flex items-center justify-center text-foreground hover:text-red-500 transition-all"
            >
              <Heart size={16} className={favorite ? "fill-red-500 text-red-500" : ""} />
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col space-y-1">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold/60">{product.material}</span>
        <Link href={`/shop/${product.id}`} className="hover:text-gold transition-colors">
          <h3 className="text-lg font-serif font-bold uppercase tracking-wider truncate">{product.name}</h3>
        </Link>
        <p className="text-gold font-sans font-medium">{formatPrice(product.price)}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
