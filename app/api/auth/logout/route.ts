import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete("shortlistai_access_token");
  response.cookies.delete("shortlistai_refresh_token");
  return response;
}
