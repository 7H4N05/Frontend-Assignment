"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard boundary error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-dashboard-bg flex flex-col items-center justify-center p-6 text-center mesh-bg">
      <div className="h-14 w-14 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-500 mb-6 shadow-lg shadow-rose-500/5">
        <AlertTriangle className="h-7 w-7" />
      </div>
      
      <h2 className="text-2xl font-black text-white tracking-tight mb-2">
        System Interrupted
      </h2>
      <p className="text-sm text-neutral-400 max-w-sm mb-8 leading-relaxed">
        A client-side pipeline error occurred. This could be due to invalid layout states or dependency conflicts.
      </p>

      <button
        onClick={() => reset()}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-indigo hover:bg-brand-indigo/90 text-white text-sm font-bold shadow-lg shadow-brand-indigo/20 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        <RefreshCw className="h-4 w-4" />
        <span>Reinitialize Dashboard</span>
      </button>
    </div>
  );
}
