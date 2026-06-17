import { NextResponse } from "next/server";
import { appUrl } from "@/lib/supabase-config";
import { getCurrentUser } from "@/lib/supabase-server";

const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

const plans = {
  starter: {
    amount: 9900,
    label: "Starter",
    description: "Shortlist AI Starter - 30 day placement preparation boost",
  },
  pro: {
    amount: 19900,
    label: "Pro",
    description: "Shortlist AI Pro - first month access",
  },
} as const;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please login with Google before purchasing a plan." },
      { status: 401 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    plan?: keyof typeof plans;
  } | null;
  const plan = body?.plan;

  if (plan !== "starter" && plan !== "pro") {
    return NextResponse.json({ error: "Choose a valid plan." }, { status: 400 });
  }

  if (!razorpayKeyId || !razorpayKeySecret) {
    return NextResponse.json(
      {
        error:
          "Razorpay keys are missing. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel environment variables.",
      },
      { status: 503 },
    );
  }

  const selectedPlan = plans[plan];
  const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString(
    "base64",
  );

  const razorpayResponse = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: selectedPlan.amount,
      currency: "INR",
      receipt: `shortlist_${plan}_${Date.now()}`,
      notes: {
        plan,
        product: "Shortlist AI",
        user_id: user.id,
      },
    }),
  });

  const payload = await razorpayResponse.json();

  if (!razorpayResponse.ok) {
    return NextResponse.json(
      { error: "Payment is not available right now. Please try again soon." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    key: razorpayKeyId,
    orderId: payload.id,
    amount: selectedPlan.amount,
    currency: "INR",
    name: "Shortlist AI",
    description: selectedPlan.description,
    plan,
    successUrl: `${appUrl}/results?payment=success&plan=${plan}`,
  });
}
