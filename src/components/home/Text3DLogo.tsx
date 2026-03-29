"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface Text3DLogoProps {
  text: string;
  className?: string;
}

const Text3DLogo = ({ text, className = "" }: Text3DLogoProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    
    // Normalize coordinates from -1 to 1 based on the container size
    const x = (clientX - left - width / 2) / (width / 2);
    const y = (clientY - top - height / 2) / (height / 2);
    
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  // The power of the tilt
  const tiltX = mousePosition.y * -15; // rotateX
  const tiltY = mousePosition.x * 15;  // rotateY

  return (
    <div 
      className={`relative perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{
          rotateX: tiltX,
          rotateY: tiltY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative inline-block w-full text-center"
      >
        {/* Core Text (Top Layer) */}
        <h1 
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold uppercase tracking-[0.2em] relative z-10"
          style={{ 
            color: "#D4AF37",
            textShadow: `
              0px 1px 0px #b08d24,
              0px 2px 0px #ab8821,
              0px 3px 0px #a3811e,
              0px 4px 0px #9a781b,
              0px 5px 0px #8f6e16,
              0px 6px 10px rgba(0,0,0,0.4),
              0px 15px 25px rgba(0,0,0,0.2),
              0px 25px 50px rgba(0,0,0,0.5)
            `,
            transform: "translateZ(50px)"
          }}
        >
          {text}
        </h1>
        
        {/* Shadow Layer (Bottom) */}
        <h1 
          className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold uppercase tracking-[0.2em] absolute top-0 left-0 w-full text-center opacity-30 blur-md select-none -z-10"
          style={{ 
             color: "#000",
             transform: "translateZ(0px) translateY(20px) scale(0.95)"
          }}
          aria-hidden="true"
        >
          {text}
        </h1>
      </motion.div>
    </div>
  );
};

export default Text3DLogo;
