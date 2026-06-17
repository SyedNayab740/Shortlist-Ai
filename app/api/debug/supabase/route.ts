import { NextResponse } from "next/server";
import { getSupabaseDebugInfo } from "@/lib/supabase-config";

export async function GET() {
  return NextResponse.json(getSupabaseDebugInfo(), {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
