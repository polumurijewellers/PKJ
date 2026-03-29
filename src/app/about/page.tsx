"use client";

import React from "react";
import { motion } from "framer-motion";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Our Legacy</span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
                A Journey of <span className="gold-gradient">Brilliance</span>
              </h1>
            </div>
            <p className="text-foreground/70 text-lg leading-relaxed">
              Founded in 1995, Aurelia began with a simple vision: to craft jewellery that tells a story. Every piece we create is a blend of traditional artistry and modern innovation, designed for those who appreciate the finer things in life.
            </p>
            <p className="text-foreground/70 text-lg leading-relaxed">
              Our master craftsmen spend hundreds of hours selecting the finest gemstones and perfecting every detail, ensuring that your Aurelia piece is not just jewellery, but a legacy to be passed down through generations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square glass-card p-4 translate-y-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover rounded-none"
            />
          </motion.div>
        </div>

        {/* Brand Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {[
            { title: "Uncompromising Quality", desc: "We source only the highest grade diamonds and 22K/18K gold." },
            { title: "Master Craftsmanship", desc: "Each design is hand-finished by artisans with decades of experience." },
            { title: "Bespoke Excellence", desc: "We bring your unique visions to life with our custom design service." },
          ].map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-10 text-center space-y-4"
            >
              <h3 className="text-xl font-serif font-bold text-gold uppercase tracking-wider">{value.title}</h3>
              <p className="text-foreground/50 text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Global Presence */}
        <div className="text-center space-y-8 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold italic gold-gradient">Around the World</h2>
          <p className="text-foreground/70 font-sans text-lg">
            From the historic lanes of London to the vibrant markets of Dubai, Aurelia has established itself as a global icon of luxury jewellery.
          </p>
          <div className="flex justify-center space-x-12 pt-10 border-t border-gold/10">
            <div>
              <p className="text-3xl font-serif text-gold">12</p>
              <p className="text-[10px] uppercase tracking-widest text-foreground/40 font-sans">Flagship Stores</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-gold">25</p>
              <p className="text-[10px] uppercase tracking-widest text-foreground/40 font-sans">Countries</p>
            </div>
            <div>
              <p className="text-3xl font-serif text-gold">150k</p>
              <p className="text-[10px] uppercase tracking-widest text-foreground/40 font-sans">Clients Worldwide</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;
