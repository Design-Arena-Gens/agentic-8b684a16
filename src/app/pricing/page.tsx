"use client";

import { useState } from "react";
import { pricingPlans } from "@/data/pricingPlans";
import { RazorpayScript, openRazorpayCheckout } from "@/lib/razorpay";
import { useCommitStore } from "@/store/useCommitStore";

export default function PricingPage() {
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  const setPlan = useCommitStore((state) => state.setPlan);

  const handleCheckout = async (planId: string) => {
    try {
      setLoadingPlanId(planId);
      const plan = pricingPlans.find((p) => p.id === planId);
      if (!plan) {
        throw new Error("Plan not found");
      }

      await openRazorpayCheckout({
        amount: planId === "starter" ? 59900 : 299900,
        currency: "INR",
        description: plan.name,
        customer: {
          name: "Freedom Seeker",
          email: "commit@example.com",
          contact: "+919999999999"
        }
      });

      setPlan(planId);
      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Checkout error", error);
    } finally {
      setLoadingPlanId(null);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-6 py-16">
      <RazorpayScript />
      <div className="text-center space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-white/40">Choose your weapon</p>
        <h1 className="text-4xl font-semibold md:text-5xl">Buy Your Freedom Plan</h1>
        <p className="text-white/60 md:text-lg">
          Only 100 seats get 50% off. Commit or wait another year to regret the hesitation.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {pricingPlans.map((plan) => (
          <div
            key={plan.id}
            className={`relative rounded-3xl border border-white/10 bg-white/5 p-8 shadow-glow transition hover:-translate-y-1 ${
              plan.highlight ? "ring-2 ring-accent-orange/60" : ""
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-4 right-6 rounded-full bg-accent-orange px-4 py-1 text-xs font-semibold uppercase tracking-widest text-white">
                Most chosen
              </span>
            )}
            <h2 className="text-3xl font-semibold">{plan.name}</h2>
            <p className="mt-2 text-white/70">{plan.description}</p>
            <p className="mt-6 text-4xl font-semibold text-accent-orange">{plan.price}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent-orange" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleCheckout(plan.id)}
              disabled={loadingPlanId === plan.id}
              className="cta-button mt-8 w-full"
            >
              {loadingPlanId === plan.id ? "Processing..." : "Unlock My Freedom"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
