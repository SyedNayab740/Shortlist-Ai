import { NextResponse } from "next/server";
import { getAccessToken, getCurrentUser, supabaseRest } from "@/lib/supabase-server";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ saved: false }, { status: 401 });

  const accessToken = await getAccessToken();
  const body = (await request.json().catch(() => null)) as {
    original_resume?: string;
    improved_resume?: unknown;
    score?: number;
    target_role?: string;
    template?: string;
  } | null;

  const resumePayload = {
    user_id: user.id,
    original_resume: body?.original_resume ?? "",
    improved_resume: body?.improved_resume ?? null,
    score: body?.score ?? null,
    target_role: body?.target_role ?? "",
    template: body?.template ?? null,
  };

  await supabaseRest({
    table: "resumes",
    method: "POST",
    accessToken,
    body: resumePayload,
    prefer: "return=minimal",
  }).catch(async () => {
    await supabaseRest({
      table: "resumes",
      method: "POST",
      accessToken,
      body: {
        user_id: resumePayload.user_id,
        original_resume: resumePayload.original_resume,
        improved_resume: resumePayload.improved_resume,
        score: resumePayload.score,
        target_role: resumePayload.target_role,
      },
      prefer: "return=minimal",
    });
  });

  return NextResponse.json({ saved: true });
}
