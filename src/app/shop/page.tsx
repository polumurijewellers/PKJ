"use client";

import React, { useState } from "react";
import ProductCard, { Product } from "@/components/shop/ProductCard";
import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronDown } from "lucide-react";

import { PRODUCTS } from "@/lib/data";

const categories = ["All", "Necklaces", "Earrings", "Rings", "Bracelets"];

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter((p: any) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 text-center md:text-left">
          <div className="space-y-4">
            <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">The Collection</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
              Timeless <span className="gold-gradient">Masterpieces</span>
            </h1>
          </div>
          <div className="flex items-center space-x-6 text-foreground/60 text-sm uppercase tracking-widest">
            <span>{filteredProducts.length} Items</span>
            <div className="flex items-center space-x-2 cursor-pointer hover:text-gold transition-colors">
              <SlidersHorizontal size={18} />
              <span>Filter</span>
            </div>
            <div className="flex items-center space-x-2 cursor-pointer hover:text-gold transition-colors">
              <span>Sort By</span>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center md:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-8 py-3 text-[10px] uppercase font-bold tracking-[0.2em] border transition-all ${
                selectedCategory === cat 
                ? "bg-gold border-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.2)]" 
                : "border-foreground/10 text-foreground/40 hover:border-gold/30 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="py-40 text-center space-y-4">
            <h3 className="text-2xl font-serif italic text-foreground/40">No pieces found in this collection.</h3>
            <button 
              onClick={() => setSelectedCategory("All")}
              className="text-gold uppercase tracking-widest text-xs hover:underline"
            >
              View All Collections
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
