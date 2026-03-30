"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, User, Mail, Heart, CheckCircle2 } from "lucide-react";
import Button from "./Button";

const Concierge = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    preference: "bridal",
  });

  useEffect(() => {
    // Show after 8 seconds of browsing
    const timer = setTimeout(() => {
      const hasJoined = localStorage.getItem("pkj_joined_circle");
      if (!hasJoined) {
        setIsOpen(true);
      }
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSubmitted(true);
        localStorage.setItem("pkj_joined_circle", "true");
        setTimeout(() => setIsOpen(false), 3000);
      }
    } catch (error) {
      console.error("Failed to submit lead:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-background border border-gold/20 rounded-3xl relative shadow-2xl"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-foreground/40 hover:text-gold transition-colors"
            >
              <X size={24} />
            </button>

            {!isSubmitted ? (
              <div className="p-8 md:p-12 space-y-8">
                <div className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center p-3 bg-gold/10 rounded-full text-gold mb-2">
                    <Sparkles size={24} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold italic gold-gradient">
                    The Concierge Circle
                  </h2>
                  <p className="text-foreground/60 font-sans text-sm">
                    Unlock exclusive early access to our rarest collections and private events.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="relative group">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40 group-focus-within:text-gold transition-colors" />
                      <input
                        required
                        type="text"
                        placeholder="Your Name"
                        className="w-full bg-foreground/5 border border-gold/10 rounded-xl px-12 py-4 outline-none focus:border-gold transition-colors text-foreground font-sans"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="relative group">
                      <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40 group-focus-within:text-gold transition-colors" />
                      <input
                        required
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-foreground/5 border border-gold/10 rounded-xl px-12 py-4 outline-none focus:border-gold transition-colors text-foreground font-sans"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="relative group md:col-span-2">
                        <Heart size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40 group-focus-within:text-gold transition-colors" />
                        <select
                          className="w-full bg-foreground/5 border border-gold/10 rounded-xl px-12 py-4 outline-none focus:border-gold transition-colors text-foreground font-sans appearance-none"
                          value={formData.preference}
                          onChange={(e) => setFormData({ ...formData, preference: e.target.value })}
                        >
                          <option value="bridal" className="bg-background">Bridal Collections</option>
                          <option value="bespoke" className="bg-background">Bespoke Design</option>
                          <option value="investment" className="bg-background">Investment Gold</option>
                          <option value="events" className="bg-background">Private Events</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <Button className="w-full py-5 text-lg" disabled={loading}>
                    {loading ? "Registering..." : "Join the Exclusive Circle"}
                  </Button>
                </form>

                <p className="text-center text-[10px] text-foreground/30 uppercase tracking-[0.2em] font-sans">
                  Private & Discretionary Enrollment Only
                </p>
              </div>
            ) : (
              <div className="p-12 md:p-20 text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center justify-center p-6 bg-gold/10 rounded-full text-gold mb-4"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <h2 className="text-3xl font-serif font-bold italic gold-gradient">
                  Welcome to the Circle
                </h2>
                <p className="text-foreground/60 font-sans leading-relaxed">
                  Your registration is complete. A dedicated PKJ curator will be in touch with your exclusive credentials shortly.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Concierge;
