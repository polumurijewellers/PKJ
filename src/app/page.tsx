"use client";

import React from "react";
import Hero from "@/components/home/Hero";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import Testimonials from "@/components/home/Testimonials";
import Button from "@/components/common/Button";
import { motion } from "framer-motion";
import { Camera, Sparkles, UserCheck } from "lucide-react";
import { SITE_DATA } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      
      {/* Featured Collections */}
      <FeaturedCollections />

      {/* Virtual Try-On CTA */}
      <section className="py-24 px-6 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(212,175,55,0.2)_0%,_transparent_60%)]" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden glass-card p-2">
              <img
                src="https://images.unsplash.com/photo-1549439602-43bbcb45f612?auto=format&fit=crop&q=80&w=1200"
                alt="AI Virtual Try-On"
                className="w-full h-full object-cover rounded-xl opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/40 flex items-center justify-center animate-pulse">
                  <Camera className="text-gold" size={32} />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] font-sans text-xs sm:text-sm">Future of Shopping</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold italic leading-tight">
                Try On <span className="gold-gradient">The Brilliance</span> From Home
              </h2>
            </div>
            
            <p className="text-foreground/70 text-lg font-sans leading-relaxed">
              Experience the magic of our AI-powered virtual try-on. Upload your photo or use your camera to see how our exquisite pieces complement your style instantly.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Sparkles className="text-gold" size={20} />, text: "Real-time AI Overlay" },
                { icon: <UserCheck className="text-gold" size={20} />, text: "Precise Face Mapping" },
                { icon: <Camera className="text-gold" size={20} />, text: "Capture & Share" },
                { icon: <Sparkles className="text-gold" size={20} />, text: "Luxury Guaranteed" },
              ].map((item, i) => (
                <li key={i} className="flex items-center space-x-3 text-sm font-sans tracking-wide">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <Link href="/try-on" className="w-full sm:w-fit block">
              <Button size="lg" className="w-full sm:w-fit">Start Your Try-On</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Testimonials />

      {/* Google Reviews */}
      <section className="py-24 px-6 bg-background border-t border-gold/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left">
            <div className="space-y-4">
              <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Customer Stories</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold italic leading-tight">
                Google <span className="gold-gradient">Reviews</span>
              </h2>
            </div>
            <div className="glass-card px-8 py-6 rounded-2xl flex flex-col items-center md:items-start shrink-0">
               <div className="flex items-center space-x-2 mb-1">
                 <span className="text-3xl font-serif font-bold text-foreground">{SITE_DATA.googleReviews.rating}</span>
                 <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} size={14} className="text-gold fill-gold" />
                    ))}
                 </div>
               </div>
               <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-bold">Based on {SITE_DATA.googleReviews.totalReviews}+ Reviews</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SITE_DATA.googleReviews.highlights.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card p-10 space-y-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-foreground font-serif font-bold text-xl italic">{review.name}</span>
                  <div className="flex space-x-1">
                    {[...Array(review.rating)].map((_, j) => (
                      <Sparkles key={j} size={12} className="text-gold fill-gold" />
                    ))}
                  </div>
                </div>
                <p className="text-foreground/60 leading-relaxed italic">"{review.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Newsletter / Brand Values */}
      <section className="py-24 px-6 bg-background text-center border-t border-gold/10">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif font-bold italic gold-gradient">Join the {SITE_DATA.name} Circle</h2>
          <p className="text-foreground/60 font-sans">Be the first to know about new collections, exclusive events, and the artistry behind our pieces.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Your Email Address"
              className="flex-1 bg-foreground/5 border border-gold/20 px-6 py-4 outline-none focus:border-gold transition-colors font-sans text-foreground"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
