import { NextResponse } from "next/server";
import { getAccessToken, getCurrentUser, supabaseRest } from "@/lib/supabase-server";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ saved: false }, { status: 401 });

  const accessToken = await getAccessToken();
  const body = (await request.json().catch(() => null)) as {
    generated_content?: string;
    target_role?: string;
    company_name?: string;
  } | null;

  const coverLetterPayload = {
    user_id: user.id,
    generated_content: body?.generated_content ?? "",
    target_role: body?.target_role ?? "",
    company_name: body?.company_name ?? "",
  };

  await supabaseRest({
    table: "cover_letters",
    method: "POST",
    accessToken,
    body: coverLetterPayload,
    prefer: "return=minimal",
  }).catch(async () => {
    await supabaseRest({
      table: "cover_letters",
      method: "POST",
      accessToken,
      body: {
        user_id: coverLetterPayload.user_id,
        generated_content: coverLetterPayload.generated_content,
        target_role: coverLetterPayload.target_role,
      },
      prefer: "return=minimal",
    });
  });

  return NextResponse.json({ saved: true });
}
