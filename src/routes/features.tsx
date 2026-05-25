import { createFileRoute } from "@tanstack/react-router";
import { PublicLayout } from "@/components/PublicNav";
import { Bot, BarChart3, ShieldCheck, Users, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/features")({ component: Features });

const features = [
  { icon: Bot, title: "AI Monitoring", text: "Continuously scan ChatGPT, Gemini and Claude for your brand mentions." },
  { icon: BarChart3, title: "Visibility Analytics", text: "Track visibility, share-of-voice and platform breakdown over time." },
  { icon: ShieldCheck, title: "Truth Verification", text: "Detect when AI quotes wrong pricing, features or policies — and fix it fast." },
  { icon: Users, title: "Competitor Intelligence", text: "Benchmark your brand against rivals across every AI platform." },
  { icon: Lightbulb, title: "Actionable Recommendations", text: "Priority-ranked steps to lift visibility, trust and mentions." },
];

function Features() {
  return (
    <PublicLayout>
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Everything you need to own AI search</h1>
        <p className="mt-4 text-muted-foreground">Purpose-built modules for monitoring, verifying and improving how AI describes your brand.</p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-24 md:grid-cols-2">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-8 backdrop-blur">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30">
                <Icon className="h-6 w-6 text-fuchsia-300" />
              </div>
              <h3 className="mt-5 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          );
        })}
      </section>
    </PublicLayout>
  );
}
