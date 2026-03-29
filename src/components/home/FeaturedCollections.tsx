"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/common/Button";
import Image from "next/image";

const collections = [
  {
    title: "Bridal Couture",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    description: "Elegant pieces for your most special day.",
  },
  {
    title: "The Diamond Edit",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    description: "Brilliance that lasts a lifetime.",
  },
  {
    title: "Gold Essentials",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    description: "Modern gold jewellery for everyday luxury.",
  },
];

const FeaturedCollections = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-gold uppercase tracking-[0.4em] font-sans text-xs sm:text-sm">Curated Styles</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold italic">
              Exquisite <span className="gold-gradient">Collections</span>
            </h2>
          </div>
          <Button variant="outline">View All Collections</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {collections.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111] mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-8 transform translate-y-4 transition-transform duration-500 group-hover:translate-y-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                  <div className="relative z-10 flex flex-col space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     <p className="text-gold uppercase tracking-widest text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500">Shop Collection</p>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
              <p className="text-foreground/40 text-sm font-sans">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;
