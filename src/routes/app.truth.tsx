import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { truthChecks } from "@/lib/mock-data";
import { ShieldCheck, AlertTriangle, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/app/truth")({ component: Truth });

const statusStyles = {
  Verified: { c: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", icon: ShieldCheck },
  Warning: { c: "bg-amber-500/15 text-amber-300 border-amber-500/30", icon: AlertTriangle },
  Critical: { c: "bg-rose-500/15 text-rose-300 border-rose-500/30", icon: ShieldAlert },
};

function Truth() {
  const counts = truthChecks.reduce(
    (a, t) => ({ ...a, [t.status]: (a[t.status] || 0) + 1 }),
    {} as Record<string, number>,
  );
  return (
    <AppShell>
      <PageHeader title="Brand Truth Verification" description="Where AI answers differ from your official brand truth." />
      <div className="space-y-6 px-6 py-6 md:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {(["Verified", "Warning", "Critical"] as const).map((s) => {
            const Icon = statusStyles[s].icon;
            return (
              <div key={s} className={`rounded-2xl border p-5 ${statusStyles[s].c}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider opacity-80">{s}</span>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="mt-3 text-3xl font-semibold">{counts[s] ?? 0}</div>
              </div>
            );
          })}
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Field</th>
                <th className="px-5 py-3">Official</th>
                <th className="px-5 py-3">AI says</th>
                <th className="px-5 py-3">Platform</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {truthChecks.map((t, i) => {
                const Icon = statusStyles[t.status].icon;
                return (
                  <tr key={i} className="border-t border-border">
                    <td className="px-5 py-3 font-medium">{t.field}</td>
                    <td className="px-5 py-3 text-foreground/80">{t.official}</td>
                    <td className="px-5 py-3 text-foreground/80">{t.aiSays}</td>
                    <td className="px-5 py-3 text-muted-foreground">{t.platform}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs ${statusStyles[t.status].c}`}>
                        <Icon className="h-3 w-3" /> {t.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
