"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sophia Loren",
    role: "Collector",
    content: "The craftsmanship at Aurelia is simply unmatched. Every piece I've acquired feels like a personal treasure with a soul of its own.",
    rating: 5,
  },
  {
    name: "Alexandra Reed",
    role: "Fashion Stylist",
    content: "I've styled many high-end brands, but Aurelia's bridal collection has a certain magic that captivates everyone who sees it.",
    rating: 5,
  },
  {
    name: "Isabella Thorne",
    role: "Business Executive",
    content: "The virtual try-on feature was a game-changer for me. I could perfectly visualize the earrings before making my purchase. Truly modern luxury.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-background border-y border-gold/10 relative overflow-hidden">
      {/* Decorative quotes */}
      <Quote className="absolute top-10 left-10 text-gold/5 w-40 h-40 -rotate-12" />
      <Quote className="absolute bottom-10 right-10 text-gold/5 w-40 h-40 rotate-168" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] font-sans text-xs sm:text-sm">Voice of Luxury</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold">
            Kind Words From <span className="gold-gradient italic">Our Patrons</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="glass-card p-10 flex flex-col space-y-6"
            >
              <div className="flex space-x-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground/80 font-sans text-lg italic leading-relaxed">
                "{item.content}"
              </p>
              <div className="pt-6 border-t border-gold/10">
                <h4 className="text-gold font-serif font-bold uppercase tracking-wider">{item.name}</h4>
                <p className="text-foreground/40 text-xs uppercase tracking-widest">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
