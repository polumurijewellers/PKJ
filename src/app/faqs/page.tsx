"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship to over 50 countries worldwide. All international shipments are fully insured and handled by specialized luxury couriers like Ferrari Express or Malca-Amit."
  },
  {
    question: "How can I be sure of the diamond quality?",
    answer: "Every Aurelia diamond is certified by GIA, IGI, or HRD. You will receive the original certificate with your purchase, and our master gemologists personally verify each stone's 4Cs."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 14-day return policy for standard collection pieces, provided they are in их original unworn condition with all tags and certificates. Bespoke or customized pieces are final sale."
  },
  {
    question: "How long does a custom request take?",
    answer: "A bespoke project typically takes 4-8 weeks from design approval to final delivery, depending on the complexity of the design and the rarity of the materials required."
  },
  {
    question: "Can I book a private viewing?",
    answer: "Absolutely. We offer private viewings at our flagship boutiques or virtually. Please contact our concierge team to schedule an appointment."
  }
];

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-3xl mx-auto space-y-16">
        
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Assistance</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
            Frequently Asked <span className="gold-gradient">Questions</span>
          </h1>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-gold/10 pb-6">
              <button
                onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                className="w-full flex justify-between items-center text-left py-4 hover:text-gold transition-colors group"
              >
                <span className="text-xl font-serif font-bold group-hover:italic">{faq.question}</span>
                {activeIndex === i ? <ChevronUp className="text-gold" /> : <ChevronDown className="text-gold" />}
              </button>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-foreground/60 text-lg leading-relaxed pt-2 pb-4">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <div className="bg-gold/5 border border-gold/20 p-10 text-center space-y-6">
          <h3 className="text-2xl font-serif font-bold italic">Still have questions?</h3>
          <p className="text-foreground/60">Our concierge is available 24/7 to assist you.</p>
          <div className="flex justify-center space-x-6">
             <button className="text-gold uppercase tracking-widest text-xs font-bold hover:underline">Contact Concierge</button>
             <button className="text-gold uppercase tracking-widest text-xs font-bold hover:underline">Book Appointment</button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FAQPage;
