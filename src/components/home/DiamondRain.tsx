"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Diamond, Sparkles, Star } from "lucide-react";

interface RainItem {
  id: number;
  type: "diamond" | "sparkle" | "star";
  x: number; // percentage (0 to 100)
  delay: number;
  duration: number;
  size: number;
  opacity: number;
}

const DiamondRain = () => {
  const [items, setItems] = useState<RainItem[]>([]);

  useEffect(() => {
    // Generate static random items only on the client to avoid hydration mismatch
    const newItems: RainItem[] = Array.from({ length: 80 }).map((_, i) => {
      const types: ("diamond" | "sparkle" | "star")[] = ["diamond", "sparkle", "star"];
      return {
        id: i,
        type: types[Math.floor(Math.random() * types.length)],
        x: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 5 + Math.random() * 30, // 5s to 35s speed variance for intense depth field
        size: 15 + Math.random() * 30, // 15px to 45px (larger and more visible)
        opacity: 0.2 + Math.random() * 0.6, // 0.2 to 0.8 opacity for brighter glow
      };
    });
    setItems(newItems);
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-gold"
          initial={{
            top: "-10%",
            left: `${item.x}%`,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            top: "110%",
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: 360,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.1, 0.9, 1], // Fade in quickly, fade out at end
          }}
        >
          {item.type === "diamond" && <Diamond size={item.size} strokeWidth={1} className="fill-gold/10 drop-shadow-[0_0_12px_rgba(212,175,55,0.8)]" />}
          {item.type === "sparkle" && <Sparkles size={item.size} strokeWidth={1} className="drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]" />}
          {item.type === "star" && <Star size={item.size} strokeWidth={1} className="fill-gold/20 drop-shadow-[0_0_12px_rgba(212,175,55,0.8)]" />}
        </motion.div>
      ))}
    </div>
  );
};

export default DiamondRain;
