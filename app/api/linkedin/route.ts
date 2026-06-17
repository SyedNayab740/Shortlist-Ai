import { NextResponse } from "next/server";
import { optimizeLinkedInProfile } from "@/lib/profile-tools";
import { getAccessToken, getCurrentUser, supabaseRest } from "@/lib/supabase-server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      headline?: string;
      about?: string;
      experience?: string;
      skills?: string;
      targetRole?: string;
    };

    const targetRole = body.targetRole?.trim() || "target role";
    const result = optimizeLinkedInProfile({
      headline: body.headline?.trim() ?? "",
      about: body.about?.trim() ?? "",
      experience: body.experience?.trim() ?? "",
      skills: body.skills?.trim() ?? "",
      targetRole,
    });

    const user = await getCurrentUser();
    if (user) {
      await supabaseRest({
        table: "linkedin_optimizations",
        method: "POST",
        accessToken: await getAccessToken(),
        body: {
          user_id: user.id,
          input_profile: [
            body.headline,
            body.about,
            body.experience,
            body.skills,
          ]
            .filter(Boolean)
            .join("\n\n"),
          optimized_profile: result,
          target_role: targetRole,
          score: result.score,
        },
        prefer: "return=minimal",
      }).catch(() => null);
    }

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Unable to improve this LinkedIn profile right now." },
      { status: 500 },
    );
  }
}
