import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  // Do not throw here to avoid breaking the build; just log for now.
  // The user must configure these environment variables in their own .env file.
  console.warn(
    '[Supabase] VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set. Authentication will not work until they are configured.',
  )
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')


