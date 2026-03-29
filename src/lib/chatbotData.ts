export interface ChatNode {
  id: string;
  message: string;
  options?: {
    label: string;
    nextId: string;
  }[];
}

export const CHATBOT_DATA: Record<string, ChatNode> = {
  welcome: {
    id: "welcome",
    message: "Welcome to PKJ Jewellers! How can I assist you today with our collections?",
    options: [
      { label: "Shop Collections", nextId: "collections" },
      { label: "Custom Jewellery", nextId: "custom" },
      { label: "Store Location & Hours", nextId: "location" },
      { label: "Shipping & Returns", nextId: "shipping" },
      { label: "Speak to an Expert", nextId: "expert" },
    ],
  },
  collections: {
    id: "collections",
    message: "We offer an exquisite range of Necklaces, Earrings, Rings, and Bangles crafted in 22K Fine Gold and certified Diamonds. What are you looking for specifically?",
    options: [
      { label: "Necklaces", nextId: "necklaces" },
      { label: "Rings", nextId: "rings" },
      { label: "Take me back", nextId: "welcome" },
    ],
  },
  necklaces: {
    id: "necklaces",
    message: "Our necklaces feature breathtaking Temple, Antique, and Modern diamond designs. Please browse our 'Shop' section or try our AI Virtual Try-On to see how they look on you!",
    options: [
      { label: "Custom design a necklace?", nextId: "custom" },
      { label: "Main Menu", nextId: "welcome" },
    ]
  },
  rings: {
    id: "rings",
    message: "From engagement rings to everyday elegance, our rings are meticulously crafted. Visit the collections page to find your perfect fit.",
    options: [
      { label: "Main Menu", nextId: "welcome" },
    ]
  },
  custom: {
    id: "custom",
    message: "We would love to bring your vision to life! Our master artisans can handcraft bespoke jewellery tailored exactly to your preferences. Would you like to schedule a consultation?",
    options: [
      { label: "Yes, connect me via WhatsApp", nextId: "expert" },
      { label: "No, maybe later", nextId: "welcome" },
    ]
  },
  location: {
    id: "location",
    message: "We are located at 9-14-14, Chanda Choultry St, Rajamahendravaram. We are open Monday to Saturday (10:00 AM - 8:00 PM) and Sunday (11:00 AM - 5:00 PM).",
    options: [
      { label: "Take me back", nextId: "welcome" },
    ],
  },
  shipping: {
    id: "shipping",
    message: "We provide Secure Global Shipping with a 14-days easy return policy. All global shipments are 100% insured.",
    options: [
      { label: "Main Menu", nextId: "welcome" },
    ],
  },
  expert: {
    id: "expert",
    message: "Please click the WhatsApp icon on the bottom right of your screen to instantly chat with our dedicated concierge!",
    options: [
      { label: "Take me back", nextId: "welcome" }
    ]
  }
};
