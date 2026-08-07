import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // Gracefully handle missing env vars for local dev without a linked project yet
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';
  
  return createBrowserClient(supabaseUrl, supabaseKey)
}
