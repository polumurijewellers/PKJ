"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ChevronDown } from "lucide-react";
import Button from "@/components/common/Button";
import { SITE_DATA } from "@/lib/data";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "General Inquiry",
    message: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Valid email is required.";
    }
    if (!formData.phone.trim() || !/^\+?[0-9\s\-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = "Valid phone number is required.";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const adminPhone = SITE_DATA.whatsappNumber.replace(/\s+/g, "");

    let whatsappMessage = `*New Contact Inquiry*\n\n`;
    whatsappMessage += `*Name:* ${formData.name}\n`;
    whatsappMessage += `*Email:* ${formData.email}\n`;
    whatsappMessage += `*Phone:* ${formData.phone}\n`;
    whatsappMessage += `*Inquiry Type:* ${formData.inquiryType}\n\n`;
    whatsappMessage += `*Message:*\n${formData.message}\n`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/${adminPhone}?text=${encodedMessage}`, "_blank");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-24">

        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-gold uppercase tracking-[0.4em] text-xs sm:text-sm">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold italic">
            Contact <span className="gold-gradient">Us</span>
          </h1>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Our dedicated concierge team is available to assist you with bespoke requests, order inquiries, or expert styling advice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Contact Information */}
          <div className="lg:col-span-5 space-y-12">
            <div className="glass-card p-10 space-y-8 h-full">
              <h3 className="text-2xl font-serif font-bold italic gold-gradient border-b border-gold/20 pb-4">Our Flagship</h3>

              <ul className="space-y-8">
                <li className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-foreground font-bold tracking-wider uppercase text-sm">Location</h4>
                    <p className="text-foreground/60 leading-relaxed text-sm">{SITE_DATA.address}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-foreground font-bold tracking-wider uppercase text-sm">Direct Line</h4>
                    <p className="text-foreground/60 text-sm">{SITE_DATA.phone}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-gold" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-foreground font-bold tracking-wider uppercase text-sm">Email</h4>
                    <p className="text-foreground/60 text-sm">{SITE_DATA.email}</p>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-gold" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-foreground font-bold tracking-wider uppercase text-sm">Working Hours</h4>
                    <p className="text-foreground/60 text-sm">{SITE_DATA.openingHours}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-10">
              <h3 className="text-2xl font-serif font-bold italic gold-gradient mb-8">Send an Inquiry</h3>
              <form onSubmit={handleSubmit} className="space-y-6 flex flex-col h-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-foreground/60 ml-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`w-full bg-transparent border ${errors.name ? 'border-red-500/50 focus:border-red-500' : 'border-gold/20 focus:border-gold'} px-6 py-4 outline-none transition-colors font-sans text-foreground rounded-none`}
                    />
                    {errors.name && <span className="text-red-500 text-xs ml-1">{errors.name}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-foreground/60 ml-1">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className={`w-full bg-transparent border ${errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-gold/20 focus:border-gold'} px-6 py-4 outline-none transition-colors font-sans text-foreground rounded-none`}
                    />
                    {errors.email && <span className="text-red-500 text-xs ml-1">{errors.email}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-foreground/60 ml-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`w-full bg-transparent border ${errors.phone ? 'border-red-500/50 focus:border-red-500' : 'border-gold/20 focus:border-gold'} px-6 py-4 outline-none transition-colors font-sans text-foreground rounded-none`}
                    />
                    {errors.phone && <span className="text-red-500 text-xs ml-1">{errors.phone}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-foreground/60 ml-1">Inquiry Type</label>
                    <div className="relative">
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full bg-background border border-gold/20 focus:border-gold px-6 py-4 outline-none transition-colors font-sans text-foreground rounded-none appearance-none"
                      >
                        <option>General Inquiry</option>
                        <option>Bespoke Design</option>
                        <option>Order Status</option>
                        <option>Feedback</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gold/60 pointer-events-none" size={16} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 flex-grow">
                  <label className="text-xs uppercase tracking-widest text-foreground/60 ml-1">Your Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we assist you today?"
                    className={`w-full h-40 bg-transparent border ${errors.message ? 'border-red-500/50 focus:border-red-500' : 'border-gold/20 focus:border-gold'} px-6 py-4 outline-none transition-colors font-sans text-foreground rounded-none resize-none`}
                  ></textarea>
                  {errors.message && <span className="text-red-500 text-xs ml-1">{errors.message}</span>}
                </div>

                <Button type="submit" size="lg" className="w-full flex items-center justify-center space-x-3 bg-green-600 hover:bg-green-700 border-none group">
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  <span className="uppercase tracking-widest font-bold">Send via WhatsApp</span>
                </Button>
              </form>
            </div>
          </div>

        </div>

        {/* FAQs Section */}
        <section id="faqs" className="pt-16 border-t border-gold/10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-serif font-bold italic gold-gradient">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {SITE_DATA.faqs.map((faq, index) => (
              <div
                key={index}
                className="glass-card border border-gold/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-foreground/5 transition-colors"
                >
                  <span className="font-serif text-lg text-foreground font-bold">{faq.question}</span>
                  <ChevronDown className={`text-gold transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`} size={20} />
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-foreground/70 leading-relaxed font-sans text-sm">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ContactPage;
