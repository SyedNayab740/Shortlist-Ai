"use client";

import { createClient } from "@supabase/supabase-js";
import {
  assertSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/supabase-config";

let browserClient: ReturnType<typeof createClient> | null = null;

export function getBrowserSupabaseClient() {
  if (!browserClient) {
    assertSupabaseConfigured();
    browserClient = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        detectSessionInUrl: false,
        flowType: "pkce",
        persistSession: true,
      },
    });
  }

  return browserClient;
}
