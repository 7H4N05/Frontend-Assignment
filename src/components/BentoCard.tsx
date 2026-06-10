"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "article" | "section" | "div";
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 16
    }
  }
};

export default function BentoCard({ children, className, as = "article" }: BentoCardProps) {
  // Map standard tags to motion component
  const Component = as === "section" 
    ? motion.section 
    : as === "div" 
      ? motion.div 
      : motion.article;

  return (
    <Component
      variants={cardVariants}
      whileHover={{ 
        scale: 1.015,
        y: -2,
        transition: { type: "spring" as const, stiffness: 300, damping: 20 }
      }}
      className={cn(
        "relative rounded-3xl bg-[#0b0b0f]/80 border border-white/[0.04] overflow-hidden card-grain group transition-colors duration-300 hover:bg-[#12121a]/90 hover:border-white/[0.08] flex flex-col justify-between p-6 shadow-2xl shadow-black/40",
        className
      )}
    >
      {/* Glowing outer hover aura using opacity and blur to prevent layout shifts */}
      <div 
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[8px] bg-gradient-to-br from-brand-indigo/20 via-brand-violet/10 to-brand-cyan/20 pointer-events-none z-0" 
      />

      {/* Internal border glow highlight */}
      <div 
        className="absolute inset-0 rounded-3xl border border-transparent group-hover:border-brand-indigo/20 pointer-events-none transition-colors duration-500 z-10" 
      />

      {/* Grid line texture overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" 
      />
      
      {/* Content wrapper - sits above background elements */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </Component>
  );
}
