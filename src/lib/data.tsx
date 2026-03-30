import { Mail, Phone, MapPin, Globe, Share2, Users } from "lucide-react";

export const SITE_DATA = {
  name: "PKJ",
  title: "Polumuri Fine Jewellery | Elegance Personified",
  description: "Experience the pinnacle of luxury with PKJ's handcrafted jewellery. Virtual try-on, 360 views, and bespoke designs.",
  // keywords: "jewellery, luxury, gold, diamonds, virtual try-on, bespoke jewellery, fine jewellery, PKJ, Mangalavaripeta, Rajamahendravaram, Andhra Pradesh, Kakinada, East Godavari, Polumuri Jewellers, Samarlakota ",

  keywords: "Polumuri Jewellers, PKJ Jewellery, Jewellery shop in Rajamahendravaram, Gold jewellery in Rajahmundry, Diamond jewellery Andhra Pradesh, Luxury jewellery store East Godavari, Jewellery shop in Mangalavaripeta, Best jewellery shop in Rajamahendravaram, Gold shop near Kakinada, Jewellery stores in Samarlakota, East Godavari gold jewellery,Andhra Pradesh jewellery stores, Gold jewellery designs, Diamond rings and necklaces, Bridal jewellery collection, Wedding jewellery sets, Antique gold jewellery, Fine jewellery India, Virtual try-on jewellery India, Custom jewellery design, Bespoke jewellery  India, Luxury jewellery brand PKJ, Premium gold jewellery showroom, Polumuri Jewellers Rajamahendravaram, PKJ Jewellery East Godavari, Gold jewellery Mangalavaripeta Rajahmundry, Diamond jewellery Kakinada Andhra Pradesh, Best jewellery shop Samarlakota, Best jewellery shop in Rajamahendravaram, ",

  logoText: "PKJ",
  subLogoText: "Polumuri Jewellery",
  whatsappNumber: "+91 9959420310",
  email: "polumuri.jewellers02@gmail.com",
  phone: "+91 9959420310",
  address: "9-14-14, Chanda Choultry St, opp. Vishnu Complex, near Nallamandhu sandhu, Mangalavaripeta, Rajamahendravaram, Andhra Pradesh 533101",
  openingHours: "Mon - Sat: 10:00 AM - 08:00 PM | Sun: 11:00 AM - 05:00 PM",

  socialLinks: [
    { icon: <Globe size={18} />, href: "#", name: "Website" },
    { icon: <Share2 size={18} />, href: "#", name: "Instagram" },
    { icon: <Users size={18} />, href: "#", name: "Facebook" },
  ],

  hero: {
    title: "Timeless",
    highlight: "Masterpieces",
    subtitle: "Exclusively Handcrafted",
    description: "Discover a world of unparalleled luxury and craftsmanship. Our unique designs are made for those who demand nothing less than perfection.",
    stats: [
      { label: "Years of Craft", value: "25+" },
      { label: "Happy Clients", value: "10k+" },
      { label: "Unique Designs", value: "500+" },
    ]
  },

  collections: [
    {
      id: "bridal",
      title: "Bridal Couture",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
      description: "Elegant pieces for your most special day.",
      href: "/shop?category=Necklaces"
    },
    {
      id: "diamond",
      title: "The Diamond Edit",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
      description: "Brilliance that lasts a lifetime.",
      href: "/shop?category=Earrings"
    },
    {
      id: "gold",
      title: "Gold Essentials",
      image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
      description: "Modern gold jewellery for everyday luxury.",
      href: "/shop?category=Bracelets"
    },
  ],

  gallery: [
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1630139676227-42799d4e7042?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800",
  ],

  googleReviews: {
    rating: 4.9,
    totalReviews: 1250,
    highlights: [
      { name: "James W.", text: "The most exquisite ring I've ever seen. The virtual try-on was spot on!", rating: 5 },
      { name: "Sarah L.", text: "Exceptional service from the concierge team. Highly recommended.", rating: 5 },
    ]
  },

  mapData: {
    lat: 17.0036893,
    lng: 81.769402,
    zoom: 17,
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3815.407115181015!2d81.769402!3d17.003689299999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37a50687ee8e0d%3A0xf7fbca5ab847d481!2sPolumuri%20Jewellers!5e0!3m2!1sen!2sin!4v1774764442660!5m2!1sen!2sin"
  },

  faqs: [
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we provide fully insured global shipping. Delivery times and customs duties vary by destination."
    },
    {
      question: "Can I customize an existing design?",
      answer: "Absolutely. Our bespoke team can modify any existing piece to match your preferences, including changing the gold purity or gemstone selection."
    },
    {
      question: "How do I care for my fine jewellery?",
      answer: "We recommend storing your pieces in the provided PKJ velvet box. Avoid direct contact with perfumes and harsh chemicals. We also offer a complimentary annual cleaning service."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 14-day easy return policy for all standard purchases. Please note that bespoke or customized orders are non-refundable."
    }
  ]
};

export const PRODUCTS: any[] = [
  { id: "1", name: "Royal Gold Choker", price: 12500, category: "Necklaces", material: "22K Yellow Gold", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800", isNew: true, description: "A masterpiece of traditional craftsmanship, this Royal Gold Choker features intricate filigree work and a timeless silhouette." },
  { id: "2", name: "Solitaire Pendant", price: 8900, category: "Necklaces", material: "18K White Gold", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800", description: "Elegant and sophisticated, this diamond solitaire pendant is set in 18K white gold." },
  { id: "3", name: "Floral Gold Studs", price: 3200, category: "Earrings", material: "18K Rose Gold", image: "https://images.unsplash.com/photo-1630139676227-42799d4e7042?auto=format&fit=crop&q=80&w=800", description: "Delicate floral earrings in 18K rose gold, perfect for daily elegance." },
  { id: "4", name: "Diamond Drops", price: 15600, category: "Earrings", material: "Platinum", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800", isNew: true, description: "Breathtaking diamond drop earrings set in pure platinum." },
  { id: "5", name: "Classic Gold Bangle", price: 5400, category: "Bracelets", material: "22K Yellow Gold", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800", description: "Timeless 22K gold bangle with hand-carved details." },
  { id: "6", name: "Emerald Eternity Ring", price: 7800, category: "Rings", material: "18K White Gold", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800", description: "A stunning emerald eternity ring set in polished 18K white gold." },
];
