"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  BookOpen, 
  LineChart, 
  Trophy, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tabId: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "analytics", label: "Analytics", icon: LineChart },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
}: SidebarProps) {
  return (
    <>
      {/* SIDEBAR FOR DESKTOP & TABLET */}
      <aside
        className={cn(
          "hidden md:flex flex-col fixed top-0 left-0 h-screen bg-card-bg/60 glass-effect border-r border-card-border transition-all duration-300 z-30 select-none",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {/* Logo / Branding */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-card-border overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-violet flex items-center justify-center shadow-lg shadow-brand-indigo/20 flex-shrink-0">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="font-bold text-lg bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent tracking-tight whitespace-nowrap"
              >
                Aether Lab
              </motion.span>
            )}
          </div>

          {/* Collapse toggle (desktop only) */}
          {!isCollapsed && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="hidden lg:flex h-6 w-6 rounded-full border border-card-border hover:border-neutral-500 bg-neutral-900/60 items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors group cursor-pointer",
                  isActive 
                    ? "text-white" 
                    : "text-neutral-400 hover:text-neutral-200"
                )}
              >
                {/* Active Highlight Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-neutral-800/40 border border-white/5 rounded-xl z-0"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30
                    }}
                  />
                )}

                <div className="relative z-10 flex items-center gap-4 w-full">
                  <Icon className={cn(
                    "h-5 w-5 transition-transform duration-300 flex-shrink-0",
                    isActive ? "text-brand-indigo" : "text-neutral-400 group-hover:scale-105"
                  )} />
                  
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Expanded trigger for collapsed state (desktop/tablet) */}
        {isCollapsed && (
          <div className="p-4 border-t border-card-border flex justify-center">
            <button
              onClick={() => setIsCollapsed(false)}
              className="h-8 w-8 rounded-lg border border-card-border bg-neutral-900/40 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800/40 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card-bg/80 glass-effect border-t border-card-border flex items-center justify-around px-4 pb-safe z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 py-1 text-xs font-medium transition-colors cursor-pointer",
                isActive ? "text-brand-indigo" : "text-neutral-400 hover:text-neutral-200"
              )}
            >
              {/* Active Dot indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeMobileIndicator"
                  className="absolute -top-3 w-1.5 h-1.5 rounded-full bg-brand-indigo"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30
                  }}
                />
              )}
              
              <Icon className={cn(
                "h-5 w-5 mb-1 transition-transform",
                isActive ? "scale-110 text-brand-indigo" : "text-neutral-400"
              )} />
              <span className="text-[10px] scale-90">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
