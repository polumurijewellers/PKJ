"use client";

import React, { use } from "react";
import Product360Viewer from "@/components/shop/Product360Viewer";
import WhatsAppOrderButton from "@/components/shop/WhatsAppOrderButton";
import { motion } from "framer-motion";
import { Camera, ShieldCheck, Truck, RotateCcw, ChevronLeft, Star, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Product } from "@/components/shop/ProductCard";
import Button from "@/components/common/Button";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { PRODUCTS } from "@/lib/data";

const ProductDetailPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const product = PRODUCTS.find((p: any) => String(p.id) === String(id)) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <Link href="/shop" className="flex items-center space-x-2 text-gold/60 hover:text-gold transition-colors text-xs uppercase tracking-widest mb-10">
          <ChevronLeft size={16} />
          <span>Back to Collection</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7 space-y-6">
            <Product360Viewer image={product.image} />
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-[#111] border border-gold/5 overflow-hidden group cursor-pointer">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">22K Fine Gold</span>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} className="fill-gold text-gold" />
                  ))}
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-bold italic leading-tight">{product.name}</h1>
              <p className="text-3xl font-sans text-gold">{formatPrice(product.price)}</p>
            </div>

            <p className="text-foreground/70 text-lg leading-relaxed font-sans">{product.description}</p>

            <div className="space-y-4 pt-6 border-t border-gold/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button 
                  onClick={() => addToCart(product)}
                  size="lg" 
                  className="w-full flex items-center justify-center space-x-3 uppercase tracking-widest font-bold"
                >
                  <ShoppingBag size={20} />
                  <span>Add to Cart</span>
                </Button>
                <WhatsAppOrderButton productName={product.name} price={product.price} id={product.id} />
              </div>
              <Link href={`/try-on?item=${product.id}`}>
                <Button variant="outline" size="lg" className="w-full flex items-center justify-center space-x-3 uppercase tracking-widest font-bold">
                  <Camera size={20} />
                  <span>Virtual Try-On</span>
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full uppercase tracking-widest font-bold opacity-40">Add to Wishlist</Button>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-gold/10">
              <div className="flex items-center space-x-3 text-foreground/60">
                <ShieldCheck size={20} className="text-gold" />
                <span className="text-[10px] uppercase tracking-widest leading-none">PKJ Certified<br/>Authentic</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/60">
                <Truck size={20} className="text-gold" />
                <span className="text-[10px] uppercase tracking-widest leading-none">Secured Global<br/>Shipping</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/60">
                <RotateCcw size={20} className="text-gold" />
                <span className="text-[10px] uppercase tracking-widest leading-none">14 Days Easy<br/>Returns</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground/60">
                <Star size={20} className="text-gold" />
                <span className="text-[10px] uppercase tracking-widest leading-none">Lifetime Service<br/>Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
