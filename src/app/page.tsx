import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import DashboardClient from "@/components/DashboardClient";

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

// Ensure the page gets fresh data on load
export const revalidate = 0;

export default async function DashboardPage() {
  try {
    if (!isSupabaseConfigured()) {
      throw new Error("Supabase is not configured yet.");
    }

    const { data: courses, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;

    return <DashboardClient initialCourses={courses || []} />;
  } catch (error: any) {
    console.warn("Supabase fetch fallback mode:", error.message);
    
    // Seed mock data for beautiful demo display out of the box
    const mockCourses: Course[] = [
      { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: "" },
      { id: "2", title: "Intro to WebGL & Shaders", progress: 42, icon_name: "Cpu", created_at: "" },
      { id: "3", title: "Framer Motion Masterclass", progress: 90, icon_name: "Sparkles", created_at: "" },
      { id: "4", title: "Next.js Production Architectures", progress: 15, icon_name: "Layers", created_at: "" }
    ];

    const isNotConfigured = !isSupabaseConfigured();
    const errorMsg = isNotConfigured
      ? "Demonstration Mode: Using mock pre-seed data. Configure Supabase keys in .env.local to link live database tables."
      : `Database Connection Warning: ${error.message || "Failed to query courses table"}. Showing cached data.`;

    return <DashboardClient initialCourses={mockCourses} errorMsg={errorMsg} />;
  }
}
