"use client";

import React, { useRef, useEffect, useState } from "react";
import { useFaceTracking } from "@/hooks/useFaceTracking";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, RefreshCw, ChevronLeft, Download, Share2, Info } from "lucide-react";
import Button from "@/components/common/Button";
import Link from "next/link";

const categories = ["Necklaces", "Earrings", "Rings"];

const jewelleryItems = [
  { id: "n1", name: "Royal Gold Choker", category: "Necklaces", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=200" },
  { id: "n2", name: "Diamond Pendant", category: "Necklaces", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=200" },
  { id: "e1", name: "Floral Gold Studs", category: "Earrings", image: "https://images.unsplash.com/photo-1630139676227-42799d4e7042?auto=format&fit=crop&q=80&w=200" },
  { id: "e2", name: "Diamond Drops", category: "Earrings", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=200" },
];

const VirtualTryOn = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { results, isLoading, error } = useFaceTracking(videoRef);
  const [selectedCategory, setSelectedCategory] = useState("Necklaces");
  const [selectedItem, setSelectedItem] = useState(jewelleryItems[0]);

  useEffect(() => {
    if (!results || !canvasRef.current || !videoRef.current) return;

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    // Scaling factors
    const videoWidth = videoRef.current.videoWidth;
    const videoHeight = videoRef.current.videoHeight;
    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;

    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
      const landmarks = results.multiFaceLandmarks[0];

      // Draw Jewellery based on Landmarks
      if (selectedItem.category === "Necklaces") {
        drawNecklace(ctx, landmarks, videoWidth, videoHeight);
      } else if (selectedItem.category === "Earrings") {
        drawEarrings(ctx, landmarks, videoWidth, videoHeight);
      }
    }
  }, [results, selectedItem]);

  const drawNecklace = (ctx: CanvasRenderingContext2D, landmarks: any, width: number, height: number) => {
    // Landmark 152 is Chin bottom, 10 is Forehead top
    // Necklace should be below the chin
    const chin = landmarks[152];
    const leftShoulder = landmarks[234]; // Approximate using face side
    const rightShoulder = landmarks[454];

    const x = chin.x * width;
    const y = (chin.y + 0.05) * height; // Drop it slightly
    const neckWidth = Math.abs(rightShoulder.x - leftShoulder.x) * width * 0.8;

    // Simple placeholder drawing for Necklace
    ctx.beginPath();
    ctx.ellipse(x, y + 20, neckWidth / 2, neckWidth / 4, 0, 0, Math.PI);
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Central gem
    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.moveTo(x - 15, y + 40);
    ctx.lineTo(x, y + 65);
    ctx.lineTo(x + 15, y + 40);
    ctx.closePath();
    ctx.fill();
    
    // Shine effect
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.arc(x - 5, y + 45, 3, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawEarrings = (ctx: CanvasRenderingContext2D, landmarks: any, width: number, height: number) => {
    // Left ear: 234/127, Right ear: 454/356
    const leftEar = landmarks[234];
    const rightEar = landmarks[454];

    [leftEar, rightEar].forEach((ear, i) => {
      const ex = ear.x * width;
      const ey = (ear.y + 0.02) * height;

      // Draw earring
      ctx.beginPath();
      ctx.arc(ex, ey, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#d4af37";
      ctx.fill();
      
      // Hanging part
      ctx.beginPath();
      ctx.moveTo(ex, ey + 10);
      ctx.lineTo(ex - 8, ey + 30);
      ctx.lineTo(ex + 8, ey + 30);
      ctx.closePath();
      ctx.fill();
    });
  };

  return (
    <div className="min-h-screen bg-background pt-24 px-6 font-sans flex flex-col items-center">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar - Controls */}
        <div className="lg:col-span-3 space-y-8 order-2 lg:order-1">
          <div className="flex items-center space-x-2 text-gold mb-4">
            <Link href="/" className="hover:underline flex items-center">
              <ChevronLeft size={20} /> Back to Home
            </Link>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-serif font-bold gold-gradient italic">Refine Your Look</h2>
            
            {/* Category Toggle */}
            <div className="flex bg-foreground/5 p-1 rounded-none border border-gold/10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex-1 py-3 text-xs uppercase tracking-widest transition-all ${
                    selectedCategory === cat ? "bg-gold text-black" : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-2 gap-4 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {jewelleryItems
                .filter((item) => item.category === selectedCategory)
                .map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setSelectedItem(item)}
                    className={`cursor-pointer border transition-all p-2 ${
                      selectedItem.id === item.id ? "border-gold bg-gold/5" : "border-foreground/10 hover:border-gold/30"
                    }`}
                  >
                    <img src={item.image} alt={item.name} className="w-full aspect-square object-cover mb-2" />
                    <p className="text-[10px] uppercase tracking-tighter text-center truncate">{item.name}</p>
                  </motion.div>
                ))}
            </div>

            <Button size="lg" className="w-full">Enquire via WhatsApp</Button>
          </div>
        </div>

        {/* Main Viewport */}
        <div className="lg:col-span-9 order-1 lg:order-2 flex flex-col space-y-6">
          <div className="relative aspect-video bg-[#111] overflow-hidden border border-gold/10 group">
            {/* Loading State */}
            {isLoading && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background/80 backdrop-blur-md">
                <RefreshCw className="animate-spin text-gold mb-4" size={48} />
                <p className="text-gold uppercase tracking-[0.3em] font-sans text-xs">Initializing AI Core...</p>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-red-900/20 backdrop-blur-md text-center p-10">
                <Info className="text-red-500 mb-4" size={48} />
                <h3 className="text-xl font-serif mb-2 text-foreground">Camera Access Required</h3>
                <p className="text-foreground/60 text-sm mb-6 max-w-md">To experience virtual try-on, please enable camera access in your browser settings and refresh the page.</p>
                <Button onClick={() => window.location.reload()}>Refresh Page</Button>
              </div>
            )}

            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
              playsInline
              muted
            />
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover scale-x-[-1] pointer-events-none"
            />

            {/* Overlay UI */}
            <div className="absolute top-6 right-6 flex space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="w-12 h-12 bg-background/50 backdrop-blur-md border border-foreground/20 flex items-center justify-center text-foreground hover:bg-gold hover:text-black transition-all">
                <Download size={20} />
              </button>
              <button className="w-12 h-12 bg-background/50 backdrop-blur-md border border-foreground/20 flex items-center justify-center text-foreground hover:bg-gold hover:text-black transition-all">
                <Share2 size={20} />
              </button>
            </div>

            <div className="absolute bottom-6 left-6 flex items-center space-x-3 bg-background/40 backdrop-blur-md px-4 py-2 border border-gold/20">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] uppercase font-sans tracking-[0.2em] text-foreground/80">
                Real-time Face Mapping Active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-card p-6 flex flex-col items-center text-center space-y-3">
              <Camera className="text-gold" size={24} />
              <h4 className="text-sm font-bold uppercase tracking-widest font-serif">Auto-Detection</h4>
              <p className="text-[11px] text-foreground/50">Our AI identifies your facial structure for perfect placement.</p>
            </div>
            <div className="glass-card p-6 flex flex-col items-center text-center space-y-3">
              <Download className="text-gold" size={24} />
              <h4 className="text-sm font-bold uppercase tracking-widest font-serif">Capture & Share</h4>
              <p className="text-[11px] text-foreground/50">Save your favorite looks and share them with your loved ones.</p>
            </div>
            <div className="glass-card p-6 flex flex-col items-center text-center space-y-3">
              <RefreshCw className="text-gold" size={24} />
              <h4 className="text-sm font-bold uppercase tracking-widest font-serif">360° Realism</h4>
              <p className="text-[11px] text-foreground/50">Moving your head allows the jewellery to follow realistically.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default VirtualTryOn;
