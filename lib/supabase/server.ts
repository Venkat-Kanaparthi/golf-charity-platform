import { createClient } from '@supabase/supabase-js';

// Server-side admin client matching the service role (bypass RLS if needed, or act as user)
// NOTE: Make sure to add SUPABASE_SERVICE_ROLE_KEY to your .env.local for backend operations
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});
