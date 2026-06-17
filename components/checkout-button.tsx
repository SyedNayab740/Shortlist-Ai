"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

type RazorpayOrder = {
  key: string;
  orderId: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  plan: "starter" | "pro";
  successUrl: string;
};

type RazorpaySuccess = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, callback: () => void) => void;
    };
  }
}

function loadRazorpayScript() {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutButton({
  plan,
  children,
  highlighted,
}: {
  plan: "starter" | "pro";
  children: React.ReactNode;
  highlighted?: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState("");

  async function startCheckout() {
    setNotice("");
    trackEvent("checkout_click", { plan });

    setIsLoading(true);
    trackEvent("checkout_started", { plan });

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const payload = (await response.json()) as RazorpayOrder & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Payment could not be started.");
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error("Payment is not available right now.");
      }

      const checkout = new window.Razorpay({
        key: payload.key,
        amount: payload.amount,
        currency: payload.currency,
        name: payload.name,
        description: payload.description,
        order_id: payload.orderId,
        theme: { color: "#7c3aed" },
        handler: async (payment: RazorpaySuccess) => {
          const confirmResponse = await fetch("/api/checkout/confirm", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              plan: payload.plan,
              razorpay_order_id: payment.razorpay_order_id,
              razorpay_payment_id: payment.razorpay_payment_id,
              razorpay_signature: payment.razorpay_signature,
            }),
          });

          if (!confirmResponse.ok) {
            setNotice("Payment succeeded, but access could not be saved. Please contact support.");
            return;
          }

          sessionStorage.setItem("shortlistai:planActivated", payload.plan);
          trackEvent("checkout_completed", { plan });
          window.location.assign(payload.successUrl);
        },
        modal: {
          ondismiss: () => {
            setIsLoading(false);
            trackEvent("checkout_cancelled", { plan });
          },
        },
      });

      checkout.on("payment.failed", () => {
        trackEvent("checkout_failed", { plan });
        window.location.assign("/pricing?payment=failed");
      });

      trackEvent("checkout_redirect", { plan });
      checkout.open();
    } catch (caught) {
      setNotice(
        caught instanceof Error
          ? caught.message
          : "Payment could not be started. Please check Razorpay setup.",
      );
      if (
        caught instanceof Error &&
        caught.message.toLowerCase().includes("login")
      ) {
        sessionStorage.setItem("shortlistai:postLoginRedirect", "/pricing");
        window.setTimeout(() => {
          window.location.assign("/login");
        }, 900);
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mt-7">
      <button
        type="button"
        onClick={startCheckout}
        disabled={isLoading}
        className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-md text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${
          highlighted
            ? "bg-gradient-to-r from-fuchsia-400 via-violet-400 to-sky-300 text-white shadow-2xl shadow-violet-950/40 hover:-translate-y-0.5 hover:shadow-fuchsia-500/25"
            : "border border-white/14 bg-white/8 text-white shadow-xl shadow-black/20 hover:-translate-y-0.5 hover:border-white/24 hover:bg-white/12"
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Opening
          </>
        ) : (
          <>
            {children}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      {notice ? (
        <p className="mt-3 rounded-lg border border-sky-200/16 bg-sky-300/8 p-3 text-sm leading-6 text-sky-100">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
