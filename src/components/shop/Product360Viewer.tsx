"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, PerspectiveCamera } from "@react-three/drei";
import JewelleryModel from "@/components/home/JewelleryModel";
import { motion } from "framer-motion";

interface Product360ViewerProps {
  image?: string;
}

const Product360Viewer = ({ image }: Product360ViewerProps) => {
  return (
    <div className="relative w-full aspect-square bg-[#0a0a0a] border border-gold/10 overflow-hidden group cursor-grab active:cursor-grabbing">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            {/* Using the same procedural model for demo purposes */}
            <JewelleryModel />
          </Stage>
          <OrbitControls 
            enableZoom={true} 
            enablePan={false}
            minDistance={2}
            maxDistance={6}
          />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
        <div className="bg-background/40 backdrop-blur-md px-4 py-2 border border-gold/20 flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-foreground/80">
            360° Interactive View
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product360Viewer;
