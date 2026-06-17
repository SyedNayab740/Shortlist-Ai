import { NextResponse } from "next/server";
import { supabaseRest } from "@/lib/supabase-server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    source?: string;
  } | null;
  const email = body?.email?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 },
    );
  }

  const saved = await supabaseRest({
    table: "leads",
    query: "?on_conflict=email,source",
    method: "POST",
    body: {
      email,
      source: body?.source?.trim() || "website",
    },
    prefer: "resolution=merge-duplicates,return=minimal",
  })
    .then(() => true)
    .catch(() => false);

  return NextResponse.json({ saved });
}
