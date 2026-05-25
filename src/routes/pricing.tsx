import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicNav";
import { Check } from "lucide-react";

export const Route = createFileRoute("/pricing")({ component: Pricing });

const plans = [
  {
    name: "Growth",
    price: "£499",
    period: "/month",
    features: ["Up to 50 prompts", "4 AI platforms", "Weekly truth scans", "Email reports", "1 brand"],
    cta: "Start Growth",
  },
  {
    name: "Agency",
    price: "£1,249",
    period: "/month",
    highlighted: true,
    features: ["Up to 250 prompts", "All AI platforms", "Daily scans + alerts", "Competitor intelligence", "Up to 10 brands"],
    cta: "Start Agency",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Unlimited prompts", "Dedicated success manager", "Custom integrations", "SLA + SSO", "Unlimited brands"],
    cta: "Talk to sales",
  },
];

function Pricing() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Simple, transparent pricing</h1>
        <p className="mt-4 text-muted-foreground">Choose the plan that fits your brand monitoring needs.</p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-24 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-2xl border p-8 backdrop-blur ${
              p.highlighted
                ? "border-fuchsia-500/40 bg-gradient-to-b from-fuchsia-500/10 to-card shadow-xl shadow-fuchsia-500/10"
                : "border-border bg-card"
            }`}
          >
            {p.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-medium text-white">
                Most popular
              </div>
            )}
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-semibold">{p.price}</span>
              <span className="text-muted-foreground">{p.period}</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-foreground/80">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" /> {f}
                </li>
              ))}
            </ul>
            <Link
              to={p.name === "Enterprise" ? "/contact" : "/register"}
              className={`mt-8 inline-flex w-full justify-center rounded-md px-4 py-2.5 text-sm font-medium ${
                p.highlighted
                  ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white"
                  : "border border-border bg-muted/60 text-foreground hover:bg-muted"
              }`}
            >
              {p.cta}
            </Link>
          </div>
        ))}
      </section>
    </PublicLayout>
  );
}
