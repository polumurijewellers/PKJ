"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary: "bg-gold text-background hover:bg-gold-light shadow-[0_0_15px_rgba(212,175,55,0.3)]",
      secondary: "bg-secondary text-foreground hover:bg-foreground/10",
      outline: "border-2 border-gold text-gold hover:bg-gold hover:text-background",
      ghost: "text-foreground hover:bg-foreground/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg font-bold uppercase tracking-widest",
    };

    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <button
          ref={ref}
          className={cn(
            "relative overflow-hidden transition-all duration-300 rounded-none disabled:opacity-50 disabled:cursor-not-allowed font-sans",
            variants[variant],
            sizes[size],
            className
          )}
          {...props}
        >
          <span className="relative z-10">{children}</span>
          {variant === "primary" && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
              animate={{
                translateX: ["-100%", "200%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          )}
        </button>
      </motion.div>
    );
  }
);

Button.displayName = "Button";

export default Button;
