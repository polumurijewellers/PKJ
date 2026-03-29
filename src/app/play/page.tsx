import React from "react";
import JewelleryMatch from "@/components/game/JewelleryMatch";
import DiamondRain from "@/components/home/DiamondRain";

export default function PlayPage() {
  return (
    <div className="min-h-screen relative bg-background pt-32 pb-20 flex flex-col items-center overflow-hidden">
      {/* Atmospheric Background strictly for the game page to give it that Premium Arcade feel */}
      <DiamondRain />
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 w-full flex flex-col items-center space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold italic gold-gradient">Le Jeu Royale</h1>
          <p className="text-foreground/60 max-w-lg mx-auto px-6 font-sans">
            Match breathtaking diamonds, sapphires, and emeralds in our exclusive client lounge. Unwind and immerse yourself in the art of fine jewellery.
          </p>
        </div>

        <JewelleryMatch />
      </div>
    </div>
  );
}
