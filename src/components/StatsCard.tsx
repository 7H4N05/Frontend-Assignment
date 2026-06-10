"use client";

import React from "react";
import BentoCard from "./BentoCard";
import { Clock, Zap, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function StatsCard() {
  const studyGoalPercent = 78;
  const circumference = 2 * Math.PI * 30; // 30 is the radius

  return (
    <BentoCard className="col-span-1 min-h-[220px] bg-[#0b0b0f]/50">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="h-9 w-9 rounded-lg bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan">
          <Clock className="h-5 w-5" />
        </div>
        
        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[9px] text-amber-500 font-bold">
          <Zap className="h-3.5 w-3.5 fill-current" />
          <span>1.5x XP BOOST</span>
        </div>
      </div>

      {/* Main Stat & Radial Meter */}
      <div className="flex justify-between items-center my-auto py-2">
        <div className="space-y-1">
          <span className="text-3xl font-black text-white tracking-tight">48.5</span>
          <span className="text-xs text-neutral-400 font-medium ml-1">HRS</span>
          <p className="text-xs text-neutral-400 font-medium">Study time this month</p>
        </div>

        {/* Circular Progress Gauge */}
        <div className="relative h-16 w-16 flex items-center justify-center">
          <svg className="h-full w-full transform -rotate-90">
            {/* Background Track */}
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="transparent"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="5"
            />
            {/* Active Glow track */}
            <motion.circle
              cx="32"
              cy="32"
              r="26"
              fill="transparent"
              stroke="url(#cyanGradient)"
              strokeWidth="5"
              strokeDasharray={2 * Math.PI * 26}
              initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 26 * (1 - studyGoalPercent / 100) }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#6366f1" />
              </linearGradient>
            </defs>
          </svg>
          {/* Percent text inside */}
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-neutral-300">
            {studyGoalPercent}%
          </div>
        </div>
      </div>

      {/* Bottom comparison */}
      <div className="flex items-center gap-1.5 text-[10px] text-brand-cyan font-bold border-t border-white/[0.04] pt-3">
        <TrendingUp className="h-3.5 w-3.5" />
        <span>+4.2 hours vs last week</span>
      </div>

    </BentoCard>
  );
}
