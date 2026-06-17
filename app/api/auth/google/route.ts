import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  appUrl,
  assertSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/supabase-config";

export async function GET() {
  try {
    assertSupabaseConfigured();

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: false,
        flowType: "implicit",
        persistSession: false,
      },
    });

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${appUrl}/auth/callback`,
        skipBrowserRedirect: true,
      },
    });

    if (error || !data.url) {
      throw new Error(error?.message ?? "Supabase did not return an OAuth URL.");
    }

    return NextResponse.redirect(data.url);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Google login could not be started.";
    const url = new URL(`${appUrl}/login`);
    url.searchParams.set("error", "supabase_config");
    url.searchParams.set("message", message);
    return NextResponse.redirect(url);
  }
}
