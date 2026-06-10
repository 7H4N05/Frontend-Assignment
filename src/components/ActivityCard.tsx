"use client";

import React, { useMemo } from "react";
import BentoCard from "./BentoCard";
import { LineChart, ArrowUpRight, CheckCircle2 } from "lucide-react";

// Generate static activity map data to prevent layout shift or re-render issues
const generateActivityData = () => {
  const data: number[] = [];
  const levels = [0, 0, 0, 1, 1, 2, 2, 3, 4, 0, 1, 2, 3, 0, 0, 1, 1, 2, 0, 0];
  
  // Create 150 days (approx. 21 weeks) of data
  for (let i = 0; i < 147; i++) {
    // Semi-randomized but consistent patterns
    const base = levels[i % levels.length];
    // Add some variation based on index
    let level = base;
    if (i % 7 === 0) level = 0; // Sundays rest
    else if (i % 15 === 3) level = 4; // High activity spikes
    else if (i % 9 === 0) level = 3;
    
    data.push(level);
  }
  return data;
};

export default function ActivityCard() {
  const activityData = useMemo(() => generateActivityData(), []);

  // Background cell color based on level
  const getCellColor = (level: number) => {
    switch (level) {
      case 4:
        return "bg-brand-indigo border border-brand-indigo/30 shadow-sm shadow-brand-indigo/35";
      case 3:
        return "bg-brand-indigo/70 border border-brand-indigo/10";
      case 2:
        return "bg-brand-indigo/40 border border-transparent";
      case 1:
        return "bg-brand-indigo/20 border border-transparent";
      default:
        return "bg-neutral-900/80 border border-transparent hover:bg-neutral-800/80";
    }
  };

  return (
    <BentoCard className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[220px] bg-[#0b0b0f]/50">
      
      {/* Top Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-brand-indigo/10 border border-brand-indigo/20 flex items-center justify-center text-brand-indigo">
            <LineChart className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-neutral-200">Learning Velocity</h3>
            <p className="text-[10px] text-neutral-500 font-semibold">LECTURES & LABS INGESTED</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-neutral-900 border border-white/[0.03] text-[10px] text-neutral-400 font-medium">
          <CheckCircle2 className="h-3 w-3 text-brand-cyan" />
          <span>Active today</span>
        </div>
      </div>

      {/* Grid Display */}
      <div className="flex-1 flex flex-col justify-center my-3 overflow-x-auto pb-2">
        <div className="min-w-[420px]">
          {/* Month Header */}
          <div className="flex text-[10px] text-neutral-500 font-semibold mb-2 pl-6 gap-10">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
          </div>

          <div className="flex gap-2">
            {/* Days of Week Y-Axis */}
            <div className="flex flex-col justify-between text-[9px] text-neutral-600 font-semibold h-[72px] pr-2 pt-0.5 select-none">
              <span>M</span>
              <span>W</span>
              <span>F</span>
            </div>

            {/* Contribution Cells */}
            <div className="grid grid-flow-col grid-rows-7 gap-1 flex-1">
              {activityData.map((level, idx) => (
                <div
                  key={idx}
                  className={`h-2 w-2 rounded-sm transition-all duration-200 hover:scale-125 cursor-pointer ${getCellColor(level)}`}
                  title={`Day ${idx + 1}: Level ${level} activity`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend & Summary Info */}
      <div className="flex justify-between items-center border-t border-white/[0.04] pt-3 text-[10px] text-neutral-500 font-medium">
        <div>
          <span>Total: </span>
          <span className="text-neutral-300 font-bold">142 modules</span>
          <span className="mx-2">•</span>
          <span>Avg: </span>
          <span className="text-neutral-300 font-bold">1.4 hours/day</span>
        </div>

        {/* Legend block */}
        <div className="flex items-center gap-1 select-none">
          <span>Less</span>
          <div className="h-2 w-2 rounded-sm bg-neutral-900" />
          <div className="h-2 w-2 rounded-sm bg-brand-indigo/20" />
          <div className="h-2 w-2 rounded-sm bg-brand-indigo/40" />
          <div className="h-2 w-2 rounded-sm bg-brand-indigo/70" />
          <div className="h-2 w-2 rounded-sm bg-brand-indigo" />
          <span>More</span>
        </div>
      </div>

    </BentoCard>
  );
}
