import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";

import { env, isSupabaseConfigured } from "@/lib/server/env";

export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured() || !env.supabaseUrl || !env.supabaseAnonKey) {
    return null;
  }

  const cookieStore = await cookies();
  type CookieSetOptions = Parameters<typeof cookieStore.set>[2];

  return createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(
        values: Array<{
          name: string;
          value: string;
          options?: CookieSetOptions;
        }>
      ) {
        values.forEach(({ name, value, options }) =>
          cookieStore.set(name, value, options)
        );
      }
    }
  });
}

export function createSupabaseAdminClient() {
  if (
    !isSupabaseConfigured() ||
    !env.supabaseUrl ||
    !env.supabaseServiceRoleKey
  ) {
    return null;
  }

  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}
