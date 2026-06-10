import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Provide fallback dummy values to prevent createClient from crashing during compile time on Vercel
const validUrl = supabaseUrl && supabaseUrl.startsWith('https://') 
  ? supabaseUrl 
  : 'https://placeholder-project.supabase.co';

const validKey = supabaseAnonKey || 'placeholder-key';

export const isSupabaseConfigured = (): boolean => {
  return (
    !!supabaseUrl &&
    !!supabaseAnonKey &&
    !supabaseUrl.includes('placeholder-project') &&
    supabaseUrl !== 'https://your-project-id.supabase.co'
  );
};

export const supabase = createClient(validUrl, validKey);
