"use client";

import React from "react";
import Link from "next/link";
import { Globe, Mail, Phone, MapPin, Share2, Users } from "lucide-react";

import { SITE_DATA } from "@/lib/data";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-gold/10 pt-20 pb-10 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        {/* Brand */}
        <div className="flex flex-col space-y-6">
          <Link href="/" className="flex flex-col">
            <span className="text-3xl font-serif font-bold tracking-[0.2em] uppercase gold-gradient">
              {SITE_DATA.name}
            </span>
            <span className="text-[12px] tracking-[0.3em] uppercase text-gold/60 -mt-1">
              {SITE_DATA.subLogoText}
            </span>
          </Link>
          <p className="text-foreground/60 text-sm leading-relaxed max-w-xs">
            {SITE_DATA.description}
          </p>
          <div className="flex space-x-4">
            {SITE_DATA.socialLinks.map((link, i) => (
              <button key={i} className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all">
                {link.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gold font-serif text-lg mb-6 uppercase tracking-widest">Collections</h4>
          <ul className="space-y-4 text-sm text-foreground/60">
            {SITE_DATA.collections.map((col) => (
              <li key={col.id}><Link href={col.href} className="hover:text-gold transition-colors">{col.title}</Link></li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-gold font-serif text-lg mb-6 uppercase tracking-widest">Support</h4>
          <ul className="space-y-4 text-sm text-foreground/60">
            <li><Link href="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            <li><Link href="/contact#faqs" className="hover:text-gold transition-colors">FAQs</Link></li>
            <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gold font-serif text-lg mb-6 uppercase tracking-widest">Visit Us</h4>
          <ul className="space-y-4 text-sm text-foreground/60">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>{SITE_DATA.address}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold shrink-0" />
              <span>{SITE_DATA.phone}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-gold shrink-0" />
              <span>{SITE_DATA.email}</span>
            </li>
            <li className="text-[10px] mt-2 opacity-50 uppercase tracking-widest">
              {SITE_DATA.openingHours}
            </li>
          </ul>
        </div>
      </div>

      {/* Credits */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-sans">
        <p>© 2026 {SITE_DATA.name} FINE JEWELLERY. ALL RIGHTS RESERVED.</p>
        <p>DESIGNED FOR PURE LUXURY</p>
      </div>
    </footer>
  );
};

export default Footer;
