import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicNav";
import {
  Bot,
  ShieldCheck,
  TrendingUp,
  Users,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: Home });

const platforms = [
  { name: "ChatGPT", color: "from-emerald-500/20 to-emerald-500/0" },
  { name: "Gemini", color: "from-blue-500/20 to-blue-500/0" },
  { name: "Claude", color: "from-orange-500/20 to-orange-500/0" },
];

const benefits = [
  { icon: TrendingUp, title: "Visibility tracking", text: "See how often AI tools mention your brand and where you rank." },
  { icon: ShieldCheck, title: "Truth verification", text: "Catch AI hallucinations about your pricing, features and policies." },
  { icon: Users, title: "Competitor intelligence", text: "Benchmark against rivals across every major AI surface." },
  { icon: Lightbulb, title: "Actionable insights", text: "Get prioritized recommendations to lift visibility and trust." },
];

function Home() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs text-foreground/80">
            <Sparkles className="h-3 w-3 text-fuchsia-500" /> Now monitoring 3 major AI platforms
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
            Know exactly how AI talks about your brand.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            AI Brand Visibility Intelligence monitors ChatGPT, Gemini and Claude — so you can verify
            facts, track competitors, and own the AI search era.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              Start free trial <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/features"
              className="rounded-md border border-border bg-muted/60 px-5 py-3 text-sm font-medium text-foreground hover:bg-muted"
            >
              See features
            </Link>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-3">
          {platforms.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl border border-border bg-gradient-to-b ${p.color} p-5 text-center backdrop-blur`}
            >
              <Bot className="mx-auto h-5 w-5 text-foreground/80" />
              <div className="mt-2 text-sm font-medium">{p.name}</div>
              <div className="text-xs text-muted-foreground">Monitored</div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight">Built for the AI search era</h2>
            <p className="mt-3 text-muted-foreground">Everything you need to manage your brand inside AI answers.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-border bg-card p-6 backdrop-blur"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30">
                    <Icon className="h-5 w-5 text-fuchsia-300" />
                  </div>
                  <div className="mt-4 text-base font-medium">{b.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{b.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">A live cockpit for AI visibility</h2>
            <p className="mt-4 text-muted-foreground">
              See where your brand shows up, where competitors outrank you, and where AI gets your facts wrong — all in
              one polished dashboard.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-foreground/80">
              {["Visibility & trust scoring", "Daily prompt scans across 4 AI tools", "Truth mismatch alerts", "Competitor benchmarks"].map(
                (x) => (
                  <li key={x} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400" /> {x}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-gradient-to-br from-indigo-950 to-violet-950 p-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Brand Visibility · Last 7 days</span>
              <span className="text-emerald-400">+12.4%</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { l: "Visibility", v: "78" },
                { l: "Trust", v: "84" },
                { l: "Mentions", v: "1,247" },
              ].map((s) => (
                <div key={s.l} className="rounded-lg border border-border bg-muted/60 p-3">
                  <div className="text-[11px] uppercase text-muted-foreground">{s.l}</div>
                  <div className="text-xl font-semibold">{s.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 h-32 rounded-lg bg-[linear-gradient(180deg,rgba(168,85,247,0.25),rgba(168,85,247,0)_70%)] [mask-image:radial-gradient(80%_60%_at_50%_100%,black,transparent)]">
              <svg viewBox="0 0 300 100" className="h-full w-full">
                <polyline
                  fill="none"
                  stroke="rgb(168,85,247)"
                  strokeWidth="2"
                  points="0,80 30,72 60,68 90,55 120,58 150,40 180,42 210,30 240,28 270,18 300,12"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-center text-3xl font-semibold tracking-tight">Loved by modern brand teams</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              { q: "We found out ChatGPT was quoting last year's pricing. AIBV caught it the same day.", a: "Head of Brand, Acme" },
              { q: "Our visibility on Gemini doubled after we acted on the recommendations.", a: "CMO, Northwind" },
              { q: "Finally a tool that treats AI search as the channel it actually is.", a: "Founder, Fluxlabs" },
            ].map((t) => (
              <div key={t.a} className="rounded-2xl border border-border bg-card p-6">
                <p className="text-sm text-foreground/80">"{t.q}"</p>
                <p className="mt-4 text-xs text-muted-foreground">— {t.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Start monitoring in minutes</h2>
        <p className="mt-3 text-muted-foreground">Set up your brand once. We do the watching.</p>
        <Link
          to="/register"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-6 py-3 text-sm font-medium text-white"
        >
          Get started free <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </PublicLayout>
  );
}
