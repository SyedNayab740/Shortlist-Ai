import { cookies } from "next/headers";
import {
  isSupabaseConfigured,
  supabaseAnonKey,
  supabaseServiceRoleKey,
  supabaseUrl,
} from "@/lib/supabase-config";

export type ShortlistUser = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at?: string;
};

export type SubscriptionPlan = "free" | "starter" | "pro";

const testProEmails = new Set(["syednayabr1109@gmail.com"]);

export type ShortlistSubscription = {
  id: string;
  user_id: string;
  plan: SubscriptionPlan;
  status: "active" | "expired" | "cancelled";
  payment_id: string | null;
  razorpay_order_id: string | null;
  order_id: string | null;
  amount: number | null;
  created_at: string;
  expires_at: string | null;
};

function authHeaders(accessToken?: string) {
  const key = supabaseServiceRoleKey || accessToken || supabaseAnonKey;
  return {
    apikey: supabaseAnonKey,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

export async function getAccessToken() {
  return (await cookies()).get("shortlistai_access_token")?.value;
}

export async function getCurrentUser() {
  if (!isSupabaseConfigured) return null;
  const accessToken = await getAccessToken();
  if (!accessToken) return null;

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!response.ok) return null;

  const user = (await response.json()) as {
    id: string;
    email?: string;
    user_metadata?: {
      full_name?: string;
      name?: string;
      avatar_url?: string;
    };
  };

  return {
    id: user.id,
    email: user.email ?? "",
    full_name: user.user_metadata?.full_name ?? user.user_metadata?.name ?? null,
    avatar_url: user.user_metadata?.avatar_url ?? null,
  };
}

export async function supabaseRest<T>({
  table,
  query = "",
  method = "GET",
  body,
  accessToken,
  prefer,
}: {
  table: string;
  query?: string;
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  accessToken?: string;
  prefer?: string;
}) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured.");
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/${table}${query}`, {
    method,
    headers: {
      ...authHeaders(accessToken),
      ...(prefer ? { Prefer: prefer } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Supabase request failed: ${table}`);
  }

  if (response.status === 204) return null as T;
  return (await response.json()) as T;
}

export async function upsertUser(user: ShortlistUser, accessToken?: string) {
  await supabaseRest({
    table: "users",
    query: "?on_conflict=id",
    method: "POST",
    body: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      avatar_url: user.avatar_url,
    },
    accessToken,
    prefer: "resolution=merge-duplicates",
  });
}

export async function getActiveSubscription(userId: string) {
  const rows = await supabaseRest<ShortlistSubscription[]>({
    table: "subscriptions",
    query: `?user_id=eq.${userId}&status=eq.active&order=created_at.desc&limit=1`,
  }).catch(() => []);

  return rows[0] ?? null;
}

export function isTestProAccount(email?: string | null) {
  return testProEmails.has((email ?? "").trim().toLowerCase());
}

export async function getCurrentPlan(
  userId: string,
  email?: string | null,
): Promise<SubscriptionPlan> {
  if (isTestProAccount(email)) return "pro";

  const subscription = await getActiveSubscription(userId);
  if (!subscription) return "free";
  if (
    subscription.expires_at &&
    new Date(subscription.expires_at).getTime() < Date.now()
  ) {
    return "free";
  }
  return subscription.plan;
}

export async function saveSubscription({
  userId,
  plan,
  paymentId,
  orderId,
  amount,
}: {
  userId: string;
  plan: Exclude<SubscriptionPlan, "free">;
  paymentId: string;
  orderId: string;
  amount: number;
}) {
  const expiresAt =
    plan === "starter"
      ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      : null;

  const body = {
    user_id: userId,
    plan,
    status: "active",
    payment_id: paymentId,
    razorpay_order_id: orderId,
    order_id: orderId,
    amount,
    expires_at: expiresAt,
  };

  await supabaseRest({
    table: "subscriptions",
    query: "?on_conflict=payment_id",
    method: "POST",
    body,
    prefer: "resolution=merge-duplicates,return=minimal",
  }).catch(async () => {
    await supabaseRest({
      table: "subscriptions",
      method: "POST",
      body: {
        user_id: userId,
        plan,
        status: "active",
        payment_id: paymentId,
        razorpay_order_id: orderId,
        expires_at: expiresAt,
      },
      prefer: "return=minimal",
    });
  });
}
