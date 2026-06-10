"use client";

import React from "react";
import { Flame, Sparkles, Award, Star } from "lucide-react";
import BentoCard from "./BentoCard";
import { motion } from "framer-motion";

const daysOfWeek = [
  { day: "M", active: true },
  { day: "T", active: true },
  { day: "W", active: true },
  { day: "T", active: true },
  { day: "F", active: true },
  { day: "S", active: false },
  { day: "S", active: false },
];

export default function HeroCard() {
  return (
    <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[220px] bg-gradient-to-br from-brand-indigo/10 via-[#0a0a0f] to-[#0d0d14]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 h-full w-full">
        
        {/* Left Side: Greeting & Stats */}
        <div className="space-y-4 max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-semibold text-brand-indigo">
            <Sparkles className="h-3 w-3" />
            <span>LEVEL 4 ARCHITECT</span>
          </div>
          
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
              Welcome back, Alex
            </h1>
            <p className="text-sm text-neutral-400 font-medium">
              You are completing lessons 18% faster than last week. Ready for today's sprints?
            </p>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-brand-cyan" />
              <span className="text-xs text-neutral-300 font-medium">1,420 XP</span>
            </div>
            <div className="h-1.5 w-1.5 rounded-full bg-neutral-700" />
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-brand-pink" />
              <span className="text-xs text-neutral-300 font-medium">Top 5% Rank</span>
            </div>
          </div>
        </div>

        {/* Right Side: Streak Indicator */}
        <div className="w-full md:w-auto bg-neutral-900/40 border border-white/[0.03] rounded-2xl p-4 flex flex-col items-center justify-center gap-4 flex-shrink-0 md:min-w-[200px]">
          <div className="flex items-center gap-3">
            {/* Animated Streak Flame */}
            <div className="relative">
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ 
                  duration: 2.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-orange-500/20 blur-md rounded-full"
              />
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-500 shadow-lg shadow-orange-500/10">
                <Flame className="h-6 w-6 fill-current animate-pulse" />
              </div>
            </div>
            
            <div className="text-left">
              <span className="text-2xl font-black text-white tracking-tight">12</span>
              <span className="text-xs font-bold text-orange-500 ml-1">DAYS</span>
              <p className="text-[10px] text-neutral-400 font-semibold uppercase tracking-wider">DAILY STREAK</p>
            </div>
          </div>

          {/* Calendar Days */}
          <div className="flex items-center gap-2 mt-1">
            {daysOfWeek.map((d, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div 
                  className={`h-7 w-7 rounded-lg text-[10px] font-bold flex items-center justify-center border transition-all ${
                    d.active 
                      ? "bg-gradient-to-tr from-orange-500 to-amber-500 border-orange-400 text-white shadow-lg shadow-orange-500/20" 
                      : "bg-neutral-950 border-white/[0.04] text-neutral-600"
                  }`}
                >
                  {d.day}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </BentoCard>
  );
}
