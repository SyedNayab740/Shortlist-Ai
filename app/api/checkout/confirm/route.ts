import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getCurrentUser,
  saveSubscription,
} from "@/lib/supabase-server";

const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;
const planAmounts = {
  starter: 9900,
  pro: 19900,
} as const;

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    plan?: "starter" | "pro";
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  } | null;

  if (
    !body?.plan ||
    !body.razorpay_order_id ||
    !body.razorpay_payment_id ||
    !body.razorpay_signature ||
    !razorpayKeySecret
  ) {
    return NextResponse.json(
      { error: "Payment confirmation failed." },
      { status: 400 },
    );
  }

  const expected = createHmac("sha256", razorpayKeySecret)
    .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
    .digest("hex");

  if (expected !== body.razorpay_signature) {
    return NextResponse.json(
      { error: "Payment signature did not match." },
      { status: 400 },
    );
  }

  await saveSubscription({
    userId: user.id,
    plan: body.plan,
    paymentId: body.razorpay_payment_id,
    orderId: body.razorpay_order_id,
    amount: planAmounts[body.plan],
  });

  return NextResponse.json({ ok: true, plan: body.plan });
}
