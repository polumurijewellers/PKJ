import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "@/components/common/Button";
import DiamondRain from "./DiamondRain";
import AILogo3D from "./AILogo3D";
import { SITE_DATA } from "@/lib/data";
import Link from "next/link";

const Hero = () => {
  const { hero } = SITE_DATA;
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  return (
    <section className="relative w-full min-h-screen lg:h-screen flex flex-col items-center justify-center overflow-hidden bg-background pt-20 lg:pt-20 pb-12 lg:pb-0">
      {/* Sentimental Falling Jewellery Background */}
      <DiamondRain />

      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.1)_0%,_transparent_70%)] pointer-events-none z-0" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center z-10">
        {/* Left Content */}
        <motion.div
          style={{ y: y1, opacity }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col space-y-4 lg:space-y-8 order-2 lg:order-1"
        >
          <div className="space-y-2">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-gold uppercase tracking-[0.4em] font-sans text-xs md:text-sm block"
            >
              {hero.subtitle}
            </motion.span>
            <h1 className="text-3xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight">
              {hero.title} <br />
              <span className="gold-gradient">{hero.highlight}</span>
            </h1>
          </div>
          
          <p className="text-foreground/70 text-lg md:text-xl max-w-lg font-sans leading-relaxed">
            {hero.description}
          </p>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 z-20">
            <Link href="/shop">
              <Button size="lg">Explore Collections</Button>
            </Link>
            <Link href="/try-on">
              <Button variant="outline" size="lg">Virtual Try-On</Button>
            </Link>
          </div>

          <div className="flex items-center space-x-8 pt-8 border-t border-gold/10 w-fit">
            {hero.stats.map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-serif text-gold">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest text-foreground/40 font-sans">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Content - Shader Processed AI Logo */}
        <motion.div
          style={{ y: y2, scale, opacity }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-[250px] md:h-[400px] lg:h-[600px] w-full cursor-grab active:cursor-grabbing order-1 lg:order-2"
        >
          <Canvas dpr={[1, 2]}>
            <PerspectiveCamera makeDefault position={[0, 0, 4]} fov={50} />
            <ambientLight intensity={1} />
            <Suspense fallback={null}>
              <AILogo3D />
              <OrbitControls 
                enableZoom={false} 
                enablePan={false}
              />
            </Suspense>
          </Canvas>

          {/* 3D Hint */}
          <div className="absolute bottom-4 right-4 flex items-center space-x-2 text-[10px] uppercase tracking-widest text-gold/40 animate-pulse font-sans pointer-events-none">
            <span>Drag to Explore 360°</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
