"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X, Heart, Moon, Sun, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_DATA } from "@/lib/data";
import { useCart } from "@/context/CartContext";
import { useTheme } from "next-themes";
import { useFavorites } from "@/context/FavoritesContext";
import { useCurrency } from "@/context/CurrencyContext";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const { totalFavorites } = useFavorites();
  const { theme, setTheme } = useTheme();
  const { currency, setCurrency } = useCurrency();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Collections", href: "/collections" },
    { name: "Gallery", href: "/gallery" },
    { name: "Virtual Try-On", href: "/try-on", highlight: true },
    { name: "About", href: "/about" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
        isScrolled ? "bg-background/80 backdrop-blur-md py-3 shadow-lg border-b border-gold/10" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-center">
          <span className="text-2xl md:text-3xl font-serif font-bold tracking-[0.2em] uppercase gold-gradient">
            {SITE_DATA.name}
          </span>
          <span className="text-[10px] md:text-[12px] font-sans tracking-[0.3em] uppercase text-gold/60 -mt-1">
            {SITE_DATA.subLogoText}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm uppercase tracking-widest font-sans transition-colors duration-300 hover:text-gold",
                link.highlight ? "text-gold font-semibold" : "text-foreground/80"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-foreground/80 hover:text-gold transition-colors hidden sm:block"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          )}

          {mounted && (
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as any)}
              className="bg-transparent text-[10px] font-bold tracking-widest uppercase text-gold/60 focus:outline-none cursor-pointer hover:text-gold transition-colors hidden lg:block"
            >
              <option value="INR" className="bg-background">INR</option>
              <option value="USD" className="bg-background">USD</option>
              <option value="AED" className="bg-background">AED</option>
              <option value="GBP" className="bg-background">GBP</option>
              <option value="EUR" className="bg-background">EUR</option>
            </select>
          )}
          <Link href="/play" className="text-foreground/80 hover:text-gold transition-colors relative hidden sm:block" title="Lounge & Games">
            <Gamepad2 size={24} />
          </Link>
          <Link href="/favorites" className="text-foreground/80 hover:text-gold transition-colors relative hidden sm:block">
            <Heart size={22} />
            {totalFavorites > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalFavorites}
              </span>
            )}
          </Link>
          <Link href="/cart" className="text-foreground/80 hover:text-gold transition-colors relative">
            <ShoppingBag size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            className="lg:hidden text-foreground/80 hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-gold/10 p-6 flex flex-col space-y-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg uppercase tracking-widest font-sans",
                  link.highlight ? "text-gold font-bold" : "text-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-6 mt-6 border-t border-gold/10 flex flex-col space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-foreground/40 font-bold">Preferences</span>
                <div className="flex items-center space-x-4">
                   <button
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    className="p-2 transition-colors border border-gold/10 rounded-full"
                  >
                    {theme === 'dark' ? <Sun size={18} className="text-gold" /> : <Moon size={18} className="text-gold" />}
                  </button>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as any)}
                    className="bg-transparent text-xs font-bold tracking-widest uppercase text-gold focus:outline-none"
                  >
                    <option value="INR" className="bg-background">INR</option>
                    <option value="USD" className="bg-background">USD</option>
                    <option value="AED" className="bg-background">AED</option>
                    <option value="GBP" className="bg-background">GBP</option>
                    <option value="EUR" className="bg-background">EUR</option>
                  </select>
                </div>
              </div>
              
              <div className="flex items-center justify-around py-4 bg-foreground/5 rounded-2xl border border-gold/10">
                <Link href="/favorites" className="flex flex-col items-center space-y-2 group" onClick={() => setIsMobileMenuOpen(false)}>
                  <Heart size={20} className="text-foreground/60 group-hover:text-gold transition-colors" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Wishlist ({totalFavorites})</span>
                </Link>
                <div className="w-[1px] h-8 bg-gold/10" />
                <Link href="/play" className="flex flex-col items-center space-y-2 group" onClick={() => setIsMobileMenuOpen(false)}>
                  <Gamepad2 size={20} className="text-foreground/60 group-hover:text-gold transition-colors" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Games</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
