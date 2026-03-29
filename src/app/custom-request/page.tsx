"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Sparkles, Send, ShieldCheck, Camera } from "lucide-react";
import Button from "@/components/common/Button";

const CustomRequestPage = () => {
  const [dragActive, setDragActive] = useState(false);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left - Bespoke Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Bespoke Design</span>
              <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
                Your Vision, <span className="gold-gradient">Our Artistry</span>
              </h1>
              <p className="text-foreground/70 text-lg leading-relaxed">
                Bring your unique ideas to life. Whether it's an heirloom redesign or a completely new concept, our master designers will work with you to create a one-of-a-kind masterpiece.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Camera size={20} />, title: "Initial Concept", desc: "Upload your sketches, reference images, or describe your vision." },
                { icon: <Sparkles size={20} />, title: "3D Visualization", desc: "Our designers create a detailed 3D render for your approval." },
                { icon: <ShieldCheck size={20} />, title: "Master Crafting", desc: "Once approved, our artisans begin the meticulous crafting process." },
              ].map((step, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-gold font-serif font-bold uppercase tracking-wider mb-1">{step.title}</h4>
                    <p className="text-foreground/50 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Request Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12"
          >
            <form className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-serif font-bold text-foreground italic">Start Your Journey</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Category</label>
                    <select className="w-full bg-foreground/5 border border-foreground/10 px-4 py-3 outline-none focus:border-gold transition-colors text-foreground appearance-none">
                      <option>Necklace</option>
                      <option>Earring</option>
                      <option>Ring</option>
                      <option>Bracelet</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Budget Range</label>
                    <select className="w-full bg-foreground/5 border border-foreground/10 px-4 py-3 outline-none focus:border-gold transition-colors text-foreground appearance-none">
                      <option>₹5,000 - ₹10,000</option>
                      <option>₹10,000 - ₹25,000</option>
                      <option>₹25,000+</option>
                      <option>TBD</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                 <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Upload Reference Images</label>
                 <div 
                  className={`w-full aspect-video border-2 border-dashed transition-all flex flex-col items-center justify-center space-y-4 cursor-pointer p-6 mt-2 ${
                    dragActive ? "border-gold bg-gold/5" : "border-foreground/10 bg-foreground/5 hover:border-gold/30"
                  }`}
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                 >
                    <Upload size={32} className="text-gold/40" />
                    <div className="text-center">
                      <p className="text-sm font-sans text-foreground/80">Drag and drop your images here</p>
                      <p className="text-[10px] uppercase tracking-widest text-foreground/40 mt-1">PNG, JPG or PDF up to 10MB</p>
                    </div>
                    <Button variant="outline" size="sm" type="button">Select Files</Button>
                 </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold font-bold">Design Description</label>
                <textarea rows={4} className="w-full bg-foreground/5 border border-foreground/10 px-4 py-3 outline-none focus:border-gold transition-colors text-foreground resize-none" placeholder="Describe your dream piece..."></textarea>
              </div>

              <Button size="lg" className="w-full flex items-center justify-center space-x-3">
                <Send size={20} />
                <span className="uppercase tracking-widest font-bold">Submit Request</span>
              </Button>

              <p className="text-[10px] text-center text-foreground/40 font-sans tracking-wide">
                *Our master designer will contact you within 48 hours for an initial consultation.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CustomRequestPage;
