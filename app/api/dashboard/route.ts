import { NextResponse } from "next/server";
import {
  getAccessToken,
  getActiveSubscription,
  getCurrentPlan,
  getCurrentUser,
  supabaseRest,
} from "@/lib/supabase-server";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  const accessToken = await getAccessToken();
  const [
    plan,
    subscription,
    resumes,
    coverLetters,
    linkedinOptimizations,
  ] = await Promise.all([
    getCurrentPlan(user.id, user.email),
    getActiveSubscription(user.id),
    supabaseRest({
      table: "resumes",
      query: `?user_id=eq.${user.id}&order=created_at.desc&limit=20`,
      accessToken,
    }).catch(() => []),
    supabaseRest({
      table: "cover_letters",
      query: `?user_id=eq.${user.id}&order=created_at.desc&limit=20`,
      accessToken,
    }).catch(() => []),
    supabaseRest({
      table: "linkedin_optimizations",
      query: `?user_id=eq.${user.id}&order=created_at.desc&limit=20`,
      accessToken,
    }).catch(() => []),
  ]);

  return NextResponse.json({
    user,
    plan,
    subscription,
    resumes,
    coverLetters,
    linkedinOptimizations,
  });
}
