"use client";

import React from "react";
import { motion } from "framer-motion";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-16">
        
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Legal</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
            Privacy <span className="gold-gradient">Policy</span>
          </h1>
        </div>

        <div className="glass-card p-12 space-y-10 text-foreground/70 leading-relaxed font-sans">
          <section className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-foreground uppercase tracking-wider">1. Information We Collect</h3>
            <p>At Aurelia, we are committed to protecting your privacy. We collect information that you provide to us directly, such as when you create an account, make a purchase, or contact our concierge. This may include your name, email address, shipping address, and payment information.</p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-foreground uppercase tracking-wider">2. How We Use Your Information</h3>
            <p>Your information is used to process your orders, provide customer support, and send you updates about our collections and events. We never sell your personal data to third parties.</p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-foreground uppercase tracking-wider">3. AI Virtual Try-On Data</h3>
            <p>Our AI Virtual Try-On feature processes your image in real-time within your browser. We do not store or transmit your facial data to our servers unless you explicitly choose to save or share your try-on image.</p>
          </section>

          <section className="space-y-4">
            <h3 className="text-xl font-serif font-bold text-foreground uppercase tracking-wider">4. Security</h3>
            <p>We implement industry-standard security measures to protect your personal information. All transactions are encrypted and processed through secure payment gateways.</p>
          </section>

          <section className="space-y-4">
             <h3 className="text-xl font-serif font-bold text-foreground uppercase tracking-wider">5. Your Rights</h3>
             <p>You have the right to access, correct, or delete your personal information at any time. Simply contact our concierge team for assistance.</p>
          </section>

          <div className="pt-10 border-t border-gold/10 text-[10px] uppercase tracking-widest text-foreground/40 text-center">
            Last Updated: March 29, 2026
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPage;
