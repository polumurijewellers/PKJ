import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import CustomCursor from "@/components/common/CustomCursor";
import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import FloatingSocials from "@/components/common/FloatingSocials";
import Chatbot from "@/components/common/Chatbot";
import Concierge from "@/components/common/Concierge";
import { CurrencyProvider } from "@/context/CurrencyContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
});

import { SITE_DATA } from "@/lib/data";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import GlobalMap from "@/components/common/GlobalMap";

export const metadata: Metadata = {
  title: {
    default: SITE_DATA.title,
    template: `%s | ${SITE_DATA.name}`
  },
  description: SITE_DATA.description,
  keywords: SITE_DATA.keywords,
  openGraph: {
    title: SITE_DATA.title,
    description: SITE_DATA.description,
    siteName: SITE_DATA.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_DATA.title,
    description: SITE_DATA.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "name": SITE_DATA.name,
    "description": SITE_DATA.description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "9-14-14, Chanda Choultry St",
      "addressLocality": "Rajamahendravaram",
      "addressRegion": "Andhra Pradesh",
      "postalCode": "533101",
      "addressCountry": "IN"
    },
    "telephone": SITE_DATA.phone,
    "url": "https://pkjjewellers.com",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "10:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "11:00",
        "closes": "17:00"
      }
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${poppins.variable} font-sans antialiased bg-background text-foreground selection:bg-gold selection:text-black`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <CurrencyProvider>
            <FavoritesProvider>
              <CartProvider>
                <CustomCursor />
                <Navbar />
                <FloatingSocials />
                <Chatbot />
                <Concierge />
                <main className="min-h-screen">
                  {children}
                </main>
                <GlobalMap />
                <Footer />
              </CartProvider>
            </FavoritesProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
