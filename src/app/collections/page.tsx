"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { SITE_DATA } from "@/lib/data";

const CollectionsPage = () => {
  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-24">
        
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Curated Excellence</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
            Our <span className="gold-gradient">Collections</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            From the timeless brilliance of our Diamond Edit to the intricate craftsmanship of Bridal Couture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {SITE_DATA.collections.map((col, i) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 1 }}
              className="group relative h-[500px] overflow-hidden glass-card p-2"
            >
               <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover rounded-lg opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif font-bold italic text-foreground drop-shadow-2xl">{col.title}</h2>
                <p className="text-foreground/80 max-w-md text-lg leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">{col.description}</p>
                 <Link href={col.href}>
                  <button className="px-8 py-3 border border-gold text-gold uppercase tracking-widest text-xs font-bold hover:bg-gold hover:text-black transition-all">
                    Explore Collection
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CollectionsPage;
