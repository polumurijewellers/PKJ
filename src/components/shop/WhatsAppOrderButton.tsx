"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import Button from "@/components/common/Button";
import { SITE_DATA } from "@/lib/data";

interface WhatsAppOrderButtonProps {
  productName: string;
  price: number;
  id: string;
}

const WhatsAppOrderButton = ({ productName, price, id }: WhatsAppOrderButtonProps) => {
  const handleWhatsAppOrder = () => {
    const adminPhone = SITE_DATA.whatsappNumber.replace(/\s+/g, ""); // Remove spaces
    const message = `Hello ${SITE_DATA.name} Concierge, I would like to order the following piece:
    
- Product: ${productName}
- ID: ${id}
- Price: ₹${price.toLocaleString()}

Please guide me with the next steps for purchase.`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${adminPhone}?text=${encodedMessage}`, "_blank");
  };

  return (
    <Button 
      size="lg" 
      onClick={handleWhatsAppOrder}
      className="bg-green-600 hover:bg-green-700 border-none shadow-[0_0_15px_rgba(22,163,74,0.3)] flex items-center justify-center space-x-3 w-full sm:w-auto"
    >
      <MessageSquare size={20} />
      <span className="uppercase tracking-widest font-bold">Order on WhatsApp</span>
    </Button>
  );
};

export default WhatsAppOrderButton;
