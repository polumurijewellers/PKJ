"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Currency = "INR" | "USD" | "AED" | "GBP" | "EUR";

interface CurrencyContextType {
  currency: Currency;
  symbol: string;
  rate: number; // Rate relative to INR
  setCurrency: (c: Currency) => void;
  formatPrice: (priceInInr: number) => string;
}

const CURRENCY_MAP: Record<Currency, { symbol: string; rate: number }> = {
  INR: { symbol: "₹", rate: 1 },
  USD: { symbol: "$", rate: 0.012 },
  AED: { symbol: "د.إ", rate: 0.044 },
  GBP: { symbol: "£", rate: 0.0095 },
  EUR: { symbol: "€", rate: 0.011 },
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: React.ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>("INR");

  useEffect(() => {
    // Auto-detect region (mocking logic similar to metal rates)
    const detectRegion = async () => {
      try {
        const res = await fetch("https://api.bigdatacloud.net/data/reverse-geocode-client");
        const data = await res.json();
        const code = data.countryCode;

        if (code === "US") setCurrency("USD");
        else if (code === "AE") setCurrency("AED");
        else if (code === "GB") setCurrency("GBP");
        else if (["FR", "DE", "IT", "ES"].includes(code)) setCurrency("EUR");
        else setCurrency("INR");
      } catch (e) {
        setCurrency("INR");
      }
    };

    detectRegion();
  }, []);

  const formatPrice = (priceInInr: number) => {
    const { symbol, rate } = CURRENCY_MAP[currency];
    const converted = priceInInr * rate;
    
    return `${symbol}${converted.toLocaleString("en-US", {
      minimumFractionDigits: currency === "INR" ? 0 : 2,
      maximumFractionDigits: currency === "INR" ? 0 : 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        symbol: CURRENCY_MAP[currency].symbol,
        rate: CURRENCY_MAP[currency].rate,
        setCurrency,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
};
