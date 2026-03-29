"use client";

import React from "react";
import Button from "@/components/common/Button";
import { SITE_DATA } from "@/lib/data";

const GlobalMap = () => {
  return (
    <section className="h-[400px] w-full relative z-10 border-t border-gold/10">
      <iframe
        src={SITE_DATA.mapData.embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%) opacity(0.8)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="dark:invert dark:hue-rotate-180 dark:opacity-80 transition-all duration-500"
      ></iframe>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="glass-card p-8 text-center space-y-4 backdrop-blur-xl border border-gold/20 shadow-2xl">
            <h3 className="text-xl md:text-2xl font-serif font-bold italic gold-gradient">Visit Our Flagship</h3>
            <p className="text-[10px] md:text-xs uppercase tracking-widest text-foreground/80 max-w-[200px] mx-auto leading-relaxed">{SITE_DATA.address}</p>
            <div className="pt-2 pointer-events-auto">
               <Button variant="outline" size="sm" onClick={() => window.open(`https://maps.google.com/?q=${SITE_DATA.mapData.lat},${SITE_DATA.mapData.lng}`)}>Get Directions</Button>
            </div>
          </div>
      </div>
    </section>
  );
};

export default GlobalMap;
