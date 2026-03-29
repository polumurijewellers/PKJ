"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Trash2, MessageSquare, Plus, Minus } from "lucide-react";
import Button from "@/components/common/Button";
import { useCart } from "@/context/CartContext";
import { SITE_DATA } from "@/lib/data";

const CartPage = () => {
  const { cart, removeFromCart, totalItems, totalPrice, clearCart, addToCart } = useCart();

  const handleWhatsAppCheckout = () => {
    const adminPhone = SITE_DATA.whatsappNumber.replace(/\s+/g, "");
    let message = `Hello ${SITE_DATA.name} Concierge, I would like to place an order for the following items:\n\n`;

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (${item.material})\n`;
      message += `   Quantity: ${item.quantity}\n`;
      message += `   Price: ₹${(item.price * item.quantity).toLocaleString()}\n\n`;
    });

    message += `Total Items: ${totalItems}\n`;
    message += `Total Price: ₹${totalPrice.toLocaleString()}\n\n`;
    message += `Please confirm my order and let me know the next steps.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${adminPhone}?text=${encodedMessage}`, "_blank");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans text-center">
        <div className="max-w-7xl mx-auto space-y-16 py-40">
          <div className="flex flex-col items-center space-y-8">
            <div className="w-24 h-24 rounded-full bg-gold/5 flex items-center justify-center border border-gold/10">
              <ShoppingBag size={40} className="text-gold/20" />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-serif font-bold italic">
                Your <span className="gold-gradient">Bag</span> is Empty
              </h1>
              <p className="text-foreground/40 max-w-md mx-auto">Discover our latest collections and find something extraordinary.</p>
            </div>
            <Link href="/shop" className="w-[300px]">
              <Button size="lg" className="w-full">Start Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-4">
            <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Shopping Bag</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
              Your <span className="gold-gradient">Treasures</span>
            </h1>
          </div>
          <button 
            onClick={clearCart}
            className="text-[10px] uppercase tracking-widest text-foreground/40 hover:text-red-500 transition-colors"
          >
            Clear Entire Bag
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-card p-6 flex flex-col sm:flex-row items-center gap-8"
                >
                  <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 border border-gold/10">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <span className="text-[10px] uppercase tracking-widest text-gold/60">{item.material}</span>
                    <h3 className="text-xl font-serif font-bold">{item.name}</h3>
                    <p className="text-gold font-sans">₹{item.price.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center space-x-6">
                     <div className="flex items-center border border-gold/20 rounded-full px-4 py-2 space-x-4">
                        <button onClick={() => removeFromCart(item.id)} className="text-gold/40 hover:text-gold transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => addToCart(item)} className="text-gold/40 hover:text-gold transition-colors">
                          <Plus size={14} />
                        </button>
                     </div>
                     <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-foreground/20 hover:text-red-500 transition-colors p-2"
                     >
                        <Trash2 size={18} />
                     </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-4">
            <div className="glass-card p-8 sticky top-32 space-y-8">
              <h3 className="text-2xl font-serif font-bold italic border-b border-gold/10 pb-4">Summary</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-foreground/60 uppercase tracking-widest">Subtotal</span>
                  <span className="text-foreground">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-foreground/60 uppercase tracking-widest">Shipping</span>
                  <span className="text-gold text-[10px] font-bold uppercase tracking-widest">Complimentary</span>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-gold/10">
                  <span className="text-lg font-serif font-bold italic">Total</span>
                  <span className="text-2xl font-sans text-gold">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <Button 
                  size="lg" 
                  className="w-full bg-green-600 hover:bg-green-700 border-none flex items-center justify-center space-x-3"
                  onClick={handleWhatsAppCheckout}
                >
                  <MessageSquare size={20} />
                  <span className="uppercase tracking-widest font-bold">Checkout on WhatsApp</span>
                </Button>
                <Link href="/shop" className="block text-center">
                  <span className="text-[10px] uppercase tracking-widest text-foreground/40 hover:text-gold transition-colors cursor-pointer">
                    Continue Shopping
                  </span>
                </Link>
              </div>

              <div className="pt-8 border-t border-gold/5 flex items-center justify-center space-x-2 text-[10px] text-foreground/40 uppercase tracking-[0.2em]">
                <Plus size={12} className="text-gold" />
                <span>PKJ Bespoke Concierge Service</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default CartPage;
