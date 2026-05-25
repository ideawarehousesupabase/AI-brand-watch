import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { recommendations } from "@/lib/mock-data";
import { Lightbulb, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/app/recommendations")({ component: Recs });

const priorityStyles: Record<string, string> = {
  Critical: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  High: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Medium: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  Low: "bg-slate-500/15 text-foreground/80 border-slate-500/30",
};

function Recs() {
  return (
    <AppShell>
      <PageHeader title="Recommendations" description="Prioritized actions to improve visibility and trust." />
      <div className="grid gap-4 px-6 py-6 md:grid-cols-2 md:px-10">
        {recommendations.map((r) => (
          <div key={r.title} className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30">
                  <Lightbulb className="h-5 w-5 text-fuchsia-300" />
                </span>
                <div>
                  <h3 className="font-semibold">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.summary}</p>
                </div>
              </div>
              <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${priorityStyles[r.priority]}`}>
                {r.priority}
              </span>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <TrendingUp className="h-4 w-4" /> Expected impact: {r.impact}
              </span>
              <button className="text-fuchsia-400 hover:underline">View details</button>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
