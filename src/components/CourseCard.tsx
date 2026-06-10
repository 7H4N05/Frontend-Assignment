"use client";

import React from "react";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import BentoCard from "./BentoCard";
import { ArrowUpRight } from "lucide-react";

export interface CourseCardProps {
  title: string;
  progress: number;
  iconName: string;
}

// Map database string to Lucide component
const IconResolver = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name] || Icons.BookOpen;
  return <IconComponent className={className} />;
};

export default function CourseCard({ title, progress, iconName }: CourseCardProps) {
  // Let's decide on a unique gradient color based on the title or progress for extra rich aesthetics
  const getGradient = (prog: number) => {
    if (prog >= 80) return "from-emerald-500 to-teal-400 text-emerald-400 shadow-emerald-500/10";
    if (prog >= 50) return "from-brand-indigo to-brand-violet text-brand-indigo shadow-brand-indigo/10";
    return "from-amber-500 to-rose-500 text-rose-400 shadow-rose-500/10";
  };

  const getProgressColor = (prog: number) => {
    if (prog >= 80) return "bg-gradient-to-r from-emerald-500 to-teal-400";
    if (prog >= 50) return "bg-gradient-to-r from-brand-indigo to-brand-violet";
    return "bg-gradient-to-r from-amber-500 to-rose-500";
  };

  return (
    <BentoCard className="col-span-1 min-h-[200px] flex flex-col justify-between group/card bg-[#0b0b0f]/50">
      
      {/* Mesh backdrop specific to this card */}
      <div className="absolute inset-0 bg-radial-gradient from-white/[0.01] to-transparent pointer-events-none" />

      {/* Header: Icon & Action */}
      <div className="flex justify-between items-start">
        <div className={`h-11 w-11 rounded-xl bg-neutral-900/60 border border-white/[0.04] flex items-center justify-center text-white/80 group-hover/card:text-white transition-colors`}>
          <IconResolver name={iconName} className="h-5 w-5" />
        </div>
        
        <button className="h-7 w-7 rounded-full bg-neutral-950 border border-white/[0.04] flex items-center justify-center text-neutral-500 group-hover/card:text-white group-hover/card:border-white/10 transition-all cursor-pointer">
          <ArrowUpRight className="h-4 w-4 transform group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Course Info */}
      <div className="space-y-4 pt-4">
        <div className="space-y-1">
          <h3 className="font-bold text-base text-neutral-100 tracking-tight leading-tight group-hover/card:text-white transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-neutral-400 font-medium">
            Active Study Module
          </p>
        </div>

        {/* Progress Section */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-neutral-500 font-semibold">Completion</span>
            <span className="text-neutral-200 font-bold">{progress}%</span>
          </div>

          <div className="relative w-full h-1.5 bg-neutral-950 rounded-full overflow-hidden border border-white/[0.03]">
            {/* Animated progress bar from 0% on load */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ 
                duration: 1.6, 
                ease: [0.25, 1, 0.5, 1], // Custom cubic-bezier for buttery-smooth easeOut
                delay: 0.1
              }}
              className={`h-full rounded-full ${getProgressColor(progress)}`}
            />
          </div>
        </div>
      </div>

    </BentoCard>
  );
}
