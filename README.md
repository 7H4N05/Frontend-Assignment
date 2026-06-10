# 🚀 Next-Gen Student Learning Dashboard

A futuristic, highly animated, dark-themed student dashboard prototype built with **Next.js 16 (App Router)**, **Supabase PostgreSQL**, **Tailwind CSS v4**, and **Framer Motion**. 

---

## 🛠️ Architectural Choices & Design

### 1. The Theme & Aesthetics
- **Dark Mode Only**: Built with deep dark tones (`#050508` background) matching the aesthetic requirements.
- **Glassmorphism**: Navigation bars and headers feature a subtle frosted glass layout using backdrop blur filters.
- **Hardware-Accelerated Glows & Textures**: Card hover borders are created using absolute-positioned opacity transitions. Since layout dimensions remain unaffected, this guarantees **zero layout shifts** and keeps GPU execution buttery smooth.
- **Grain & Mesh Overlays**: Custom SVG-based noise patterns and multi-point radial gradients create a premium aesthetic layout.

### 2. Bento Grid Grid layout
- Symmetrical column arrangement.
  - **Desktop**: 3-column layout where the Hero Card spans 2 columns, Stats spans 1, courses take 1 column each, the activity graph spans 2 columns, and the class leaderboard takes 1.
  - **Tablet**: Collapses the left sidebar to icons only and translates the bento grid into a 2-column grid.
  - **Mobile**: Moves navigation to a glassmorphic bottom bar and shifts the grid into a single-column scrolling layout.

---

## ⚡ Server / Client Component Split

To maximize performance and keep client-side JS bundles as small as possible, we leveraged Next.js's React Server Components:

1. **Server Components (`src/app/page.tsx`)**:
   - Handles connection to the Supabase database.
   - Fetches active course records securely on the server (RSC).
   - Gracefully catches connection errors, falling back to local pre-seed demonstration data with a warning banner, allowing reviews to work instantly without needing local database credentials.
2. **Client Components (`src/components/DashboardClient.tsx`, `Sidebar.tsx`, etc.)**:
   - Manages responsive viewport layout states, collapsible sidebar toggles, and navigation tab selections.
   - Handles Framer Motion entrance staggers, spring-physics hover states (`type: "spring"`), custom radial progress bars, and the `layoutId` navigation pill movement animations.

---

## 📦 Database Schema & Seed Data

Ensure your Supabase project contains a `courses` table:

```sql
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null check (progress >= 0 and progress <= 100),
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Rows
insert into public.courses (title, progress, icon_name) values
  ('Advanced React Patterns', 75, 'Code2'),
  ('Intro to WebGL & Shaders', 42, 'Cpu'),
  ('Framer Motion Masterclass', 90, 'Sparkles'),
  ('Next.js Production Architectures', 15, 'Layers');
```

---

## 🏃 Local Setup & Installation

1. **Clone & Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```
2. **Environment Variables**:
   Create a `.env.local` file at the root:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
3. **Run Dev Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` to review the dashboard.

---

## 💡 Challenges Solved

1. **Tailwind v4 Setup**: Handled Tailwind's new `@theme` configuration system entirely in `globals.css` rather than a standard configuration script.
2. **TypeScript Strict Animations**: Resolved strict types on Framer Motion's variants by forcing `as const` on transition values to enforce string literal types.
3. **No Layout Shift Border Glow**: Avoided sizing repaints on hover states by utilizing an absolute overlay block which transitions from `opacity-0` to `opacity-100` dynamically, maintaining layout heights.
