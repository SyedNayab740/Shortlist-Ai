import { NextResponse } from "next/server";
import {
  getActiveSubscription,
  getCurrentPlan,
  getCurrentUser,
} from "@/lib/supabase-server";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null, plan: "free", subscription: null });
  }

  const [plan, subscription] = await Promise.all([
    getCurrentPlan(user.id, user.email),
    getActiveSubscription(user.id),
  ]);

  return NextResponse.json({ user, plan, subscription });
}
