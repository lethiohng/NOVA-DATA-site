import { createClient } from "@supabase/supabase-js";

/**
 * Client có quyền service role (bỏ qua RLS). CHỈ dùng trong route handler phía server,
 * không import vào component client. Dùng cho webhook thanh toán và tạo đơn.
 */
export function createSupabaseServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
