import React from "react";

export default function DashboardLoading() {
  return (
    <div className="flex min-h-screen bg-dashboard-bg mesh-bg">
      {/* Sidebar Placeholder */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/[0.04] bg-card-bg/60 glass-effect p-6 space-y-6 h-screen">
        <div className="h-10 w-32 bg-neutral-900 animate-pulse rounded-lg" />
        <div className="flex-1 space-y-4 pt-8">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-neutral-900 animate-pulse rounded-xl w-full" />
          ))}
        </div>
      </aside>

      {/* Main Content Placeholder */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header Placeholder */}
        <header className="h-20 border-b border-white/[0.04] px-8 flex items-center justify-between bg-dashboard-bg/85 glass-effect">
          <div className="h-6 w-28 bg-neutral-900 animate-pulse rounded-md" />
          <div className="flex gap-4">
            <div className="h-9 w-40 bg-neutral-900 animate-pulse rounded-xl" />
            <div className="h-9 w-9 bg-neutral-900 animate-pulse rounded-xl" />
          </div>
        </header>

        {/* Bento Grid Skeleton */}
        <main className="flex-1 p-8 overflow-y-auto max-w-[1400px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Hero Card Skeleton */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[220px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex justify-between items-center">
              <div className="space-y-4 w-1/2">
                <div className="h-5 w-24 bg-neutral-900 animate-pulse rounded-md" />
                <div className="h-8 w-48 bg-neutral-900 animate-pulse rounded-lg" />
                <div className="h-4 w-32 bg-neutral-900 animate-pulse rounded-md" />
              </div>
              <div className="h-28 w-48 bg-neutral-900/60 animate-pulse rounded-2xl" />
            </div>

            {/* Stats Card Skeleton */}
            <div className="col-span-1 min-h-[220px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-8 w-8 bg-neutral-900 animate-pulse rounded-lg" />
              <div className="h-10 w-24 bg-neutral-900 animate-pulse rounded-lg" />
              <div className="h-4 w-full bg-neutral-900 animate-pulse rounded-md" />
            </div>

            {/* Course Card 1 Skeleton */}
            <div className="col-span-1 min-h-[200px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-10 w-10 bg-neutral-900 animate-pulse rounded-xl" />
              <div className="space-y-3">
                <div className="h-5 w-3/4 bg-neutral-900 animate-pulse rounded-md" />
                <div className="h-3 w-full bg-neutral-900 animate-pulse rounded-full" />
              </div>
            </div>

            {/* Course Card 2 Skeleton */}
            <div className="col-span-1 min-h-[200px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-10 w-10 bg-neutral-900 animate-pulse rounded-xl" />
              <div className="space-y-3">
                <div className="h-5 w-2/3 bg-neutral-900 animate-pulse rounded-md" />
                <div className="h-3 w-full bg-neutral-900 animate-pulse rounded-full" />
              </div>
            </div>

            {/* Course Card 3 Skeleton */}
            <div className="col-span-1 min-h-[200px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-10 w-10 bg-neutral-900 animate-pulse rounded-xl" />
              <div className="space-y-3">
                <div className="h-5 w-1/2 bg-neutral-900 animate-pulse rounded-md" />
                <div className="h-3 w-full bg-neutral-900 animate-pulse rounded-full" />
              </div>
            </div>

            {/* Activity Card Skeleton */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 min-h-[220px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-6 w-32 bg-neutral-900 animate-pulse rounded-md" />
              <div className="h-20 bg-neutral-900/50 animate-pulse rounded-lg w-full" />
              <div className="h-4 w-1/3 bg-neutral-900 animate-pulse rounded-md" />
            </div>

            {/* Leaderboard Card Skeleton */}
            <div className="col-span-1 min-h-[220px] rounded-3xl bg-[#0b0b0f]/40 border border-white/[0.02] p-6 flex flex-col justify-between">
              <div className="h-6 w-20 bg-neutral-900 animate-pulse rounded-md" />
              <div className="space-y-3 flex-1 justify-center flex flex-col">
                <div className="h-8 bg-neutral-900 animate-pulse rounded-xl w-full" />
                <div className="h-8 bg-neutral-900 animate-pulse rounded-xl w-full" />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
