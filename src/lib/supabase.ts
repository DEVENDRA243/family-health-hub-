import { createClient } from '@supabase/supabase-js';

const runtimeEnv =
  (typeof window !== 'undefined' &&
    (window as unknown as { __ENV__?: Record<string, string> }).__ENV__) ||
  {};

const supabaseUrl = (runtimeEnv.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (runtimeEnv.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseConfigured =
  /^https?:\/\//i.test(supabaseUrl) && supabaseAnonKey.length > 0;

if (!isSupabaseConfigured) {
  console.warn('Supabase key not set. Running in preview mode without backend authentication.');
}

export const supabase = createClient(
  isSupabaseConfigured ? supabaseUrl : 'https://placeholder.supabase.co',
  isSupabaseConfigured ? supabaseAnonKey : 'placeholder-anon-key'
);
