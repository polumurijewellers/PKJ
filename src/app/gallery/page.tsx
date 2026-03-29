"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SITE_DATA } from "@/lib/data";

import { X, Maximize2 } from "lucide-react";

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-16">
        
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Artistry in Focus</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
            The <span className="gold-gradient">Gallery</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            A visual journey through our most exquisite creations and the meticulous craftsmanship behind every piece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITE_DATA.gallery.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              onClick={() => setSelectedImage(img)}
              className="relative aspect-square overflow-hidden group glass-card p-2 cursor-pointer"
            >
              <img
                src={img}
                alt={`Gallery Image ${i + 1}`}
                className="w-full h-full object-cover rounded-lg opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center backdrop-blur-md">
                     <Maximize2 size={20} className="text-foreground" />
                  </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-20"
              onClick={() => setSelectedImage(null)}
            >
              <button 
                className="absolute top-10 right-10 text-foreground/40 hover:text-foreground transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X size={40} />
              </button>
              
              <motion.img
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={selectedImage}
                alt="Selected Gallery Image"
                className="max-w-full max-h-full object-contain shadow-2xl rounded-lg"
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default GalleryPage;
