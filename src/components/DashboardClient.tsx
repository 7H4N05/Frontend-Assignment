"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Sidebar, { navItems } from "./Sidebar";
import HeroCard from "./HeroCard";
import CourseCard from "./CourseCard";
import ActivityCard from "./ActivityCard";
import StatsCard from "./StatsCard";
import LeaderboardCard from "./LeaderboardCard";
import { 
  Bell, 
  Search, 
  Calendar, 
  AlertTriangle, 
  RefreshCw, 
  BookOpen, 
  Trophy, 
  Settings,
  LineChart
} from "lucide-react";
import { Course } from "@/app/page";

interface DashboardClientProps {
  initialCourses: Course[];
  errorMsg?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

export default function DashboardClient({ initialCourses, errorMsg }: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    setCurrentDate(new Date().toLocaleDateString('en-US', options));
  }, []);

  // Responsive sidebar collapsing rules: auto-collapse on tablet sizes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsCollapsed(false);
      }
    };
    
    // Set initial size
    handleResize();
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex min-h-screen bg-dashboard-bg mesh-bg">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content Area */}
      <div 
        className={`flex-1 flex flex-col min-h-screen pb-24 md:pb-8 transition-all duration-300 ${
          isCollapsed ? "md:pl-20" : "md:pl-64"
        }`}
      >
        
        {/* Top Header / Bar */}
        <header className="h-20 border-b border-white/[0.04] px-6 md:px-8 flex items-center justify-between sticky top-0 bg-dashboard-bg/80 glass-effect z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold tracking-tight text-white capitalize">
              {activeTab}
            </h2>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-white/[0.03] text-xs text-neutral-400 font-medium">
              <Calendar className="h-3.5 w-3.5" />
              <span>{currentDate}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Input (Desktop only) */}
            <div className="hidden md:flex items-center gap-2 bg-neutral-900/60 border border-white/[0.03] rounded-xl px-3 py-2 w-64 focus-within:border-brand-indigo/50 transition-colors">
              <Search className="h-4 w-4 text-neutral-500" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="bg-transparent border-none outline-none text-xs text-neutral-200 placeholder-neutral-500 w-full"
              />
            </div>

            {/* Notifications */}
            <button className="h-9 w-9 rounded-xl bg-neutral-950 border border-white/[0.04] flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer transition-colors relative">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-brand-pink" />
            </button>

            {/* Profile Avatar */}
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="h-9 w-9 rounded-xl bg-gradient-to-tr from-brand-indigo to-brand-pink p-[1px] cursor-pointer shadow-lg shadow-brand-indigo/10"
            >
              <div className="h-full w-full rounded-[11px] bg-neutral-950 flex items-center justify-center text-xs font-bold text-white">
                AL
              </div>
            </motion.button>
          </div>
        </header>

        {/* Inner Content Grid */}
        <main className="flex-1 p-6 md:p-8 space-y-6 max-w-[1400px] w-full mx-auto">
          
          {/* Database offline indicator / Warning banner */}
          {errorMsg && (
            <div className="flex items-center justify-between p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-medium">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-4 w-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
              <button 
                onClick={() => window.location.reload()}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 transition-colors border border-amber-500/20 font-semibold cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
                <span>Reconnect</span>
              </button>
            </div>
          )}

          {/* Render Tab Contents */}
          {activeTab === "dashboard" && (
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {/* Bento Grid Row 1 */}
              <HeroCard />
              <StatsCard />

              {/* Bento Grid Row 2: Dynamic Course Tiles */}
              {initialCourses.map((course) => (
                <CourseCard 
                  key={course.id}
                  title={course.title}
                  progress={course.progress}
                  iconName={course.icon_name}
                />
              ))}

              {/* Bento Grid Row 3 */}
              <ActivityCard />
              <LeaderboardCard />
            </motion.div>
          )}

          {activeTab === "courses" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 p-6 rounded-3xl bg-[#0b0b0f]/50 border border-white/[0.04]">
                <BookOpen className="h-8 w-8 text-brand-indigo" />
                <div>
                  <h3 className="font-bold text-lg text-white">Active Curriculum</h3>
                  <p className="text-sm text-neutral-400">Manage your active lecture enrollments and materials.</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {initialCourses.map((course) => (
                  <CourseCard 
                    key={course.id}
                    title={course.title}
                    progress={course.progress}
                    iconName={course.icon_name}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <ActivityCard />
              <StatsCard />
            </motion.div>
          )}

          {activeTab === "leaderboard" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md"
            >
              <LeaderboardCard />
            </motion.div>
          )}

          {activeTab === "settings" && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-3xl bg-[#0b0b0f]/50 border border-white/[0.04] space-y-4"
            >
              <div className="flex items-center gap-3">
                <Settings className="h-6 w-6 text-brand-indigo" />
                <h3 className="font-bold text-lg text-white">Preferences & Parameters</h3>
              </div>
              <p className="text-sm text-neutral-400">Settings console under active development.</p>
            </motion.div>
          )}

        </main>
      </div>
    </div>
  );
}
