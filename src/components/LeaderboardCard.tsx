"use client";

import React from "react";
import BentoCard from "./BentoCard";
import { Trophy, ChevronRight } from "lucide-react";

const leaderboardData = [
  { rank: 1, name: "Sophia Chen", xp: "1,840 XP", active: false, badge: "🥇" },
  { rank: 2, name: "Liam O'Connor", xp: "1,590 XP", active: false, badge: "🥈" },
  { rank: 3, name: "Alex (You)", xp: "1,420 XP", active: true, badge: "🥉" },
];

export default function LeaderboardCard() {
  return (
    <BentoCard className="col-span-1 min-h-[220px] bg-[#0b0b0f]/50">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="h-9 w-9 rounded-lg bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center text-brand-violet">
          <Trophy className="h-5 w-5" />
        </div>
        
        <button className="text-[10px] text-neutral-400 font-bold hover:text-white flex items-center gap-0.5 group/btn cursor-pointer">
          <span>View All</span>
          <ChevronRight className="h-3.5 w-3.5 transform group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* List content */}
      <div className="flex-1 flex flex-col justify-center space-y-2.5 my-2">
        {leaderboardData.map((user) => (
          <div
            key={user.rank}
            className={`flex items-center justify-between p-2 rounded-xl border transition-all duration-300 ${
              user.active
                ? "bg-brand-violet/10 border-brand-violet/20 shadow-md shadow-brand-violet/5"
                : "bg-neutral-900/30 border-transparent hover:bg-neutral-900/50"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm">{user.badge}</span>
              <div className="text-left">
                <span className={`text-xs font-bold ${user.active ? "text-white" : "text-neutral-300"}`}>
                  {user.name}
                </span>
                <p className="text-[9px] text-neutral-500 font-medium">Rank {user.rank}</p>
              </div>
            </div>

            <div className="text-right">
              <span className={`text-xs font-black ${user.active ? "text-brand-violet" : "text-neutral-400"}`}>
                {user.xp}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom text */}
      <div className="text-[9px] text-neutral-500 font-semibold uppercase tracking-wider text-center">
        🏆 STAGE 3 // WEEKLY RANKINGS
      </div>

    </BentoCard>
  );
}
