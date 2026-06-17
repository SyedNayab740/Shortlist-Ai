import { NextResponse } from "next/server";
import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseUrl,
} from "@/lib/supabase-config";
import { upsertUser } from "@/lib/supabase-server";

export async function POST(request: Request) {
  if (!isSupabaseConfigured) {
    return NextResponse.json(
      { error: "Supabase authentication is not configured." },
      { status: 503 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: string | number;
  } | null;

  const accessToken = body?.access_token;
  const refreshToken = body?.refresh_token;
  if (!accessToken || !refreshToken) {
    return NextResponse.json({ error: "Missing auth session." }, { status: 400 });
  }

  const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!userResponse.ok) {
    return NextResponse.json({ error: "Login failed." }, { status: 401 });
  }

  const user = (await userResponse.json()) as {
    id: string;
    email?: string;
    user_metadata?: {
      full_name?: string;
      name?: string;
      avatar_url?: string;
    };
  };

  await upsertUser(
    {
      id: user.id,
      email: user.email ?? "",
      full_name: user.user_metadata?.full_name ?? user.user_metadata?.name ?? null,
      avatar_url: user.user_metadata?.avatar_url ?? null,
    },
    accessToken,
  ).catch(() => null);

  const response = NextResponse.json({ ok: true });
  const maxAge = Number(body.expires_in ?? 60 * 60 * 24 * 7);
  response.cookies.set("shortlistai_access_token", accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge,
  });
  response.cookies.set("shortlistai_refresh_token", refreshToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
