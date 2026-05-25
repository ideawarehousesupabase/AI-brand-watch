import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { getCompetitors } from "@/lib/mock-data";
import { useBrandName } from "@/lib/brand";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, Legend } from "recharts";

export const Route = createFileRoute("/app/competitors")({ component: Competitors });

function Competitors() {
  const brandName = useBrandName();
  const competitors = getCompetitors(brandName);
  const rankTrend = [
    { week: "W1", [brandName]: 3.2, "Acme Cloud": 1.8, "Nimbus Co": 3.0 },
    { week: "W2", [brandName]: 2.8, "Acme Cloud": 1.7, "Nimbus Co": 3.1 },
    { week: "W3", [brandName]: 2.5, "Acme Cloud": 1.6, "Nimbus Co": 2.9 },
    { week: "W4", [brandName]: 2.1, "Acme Cloud": 1.6, "Nimbus Co": 2.9 },
  ];
  return (
    <AppShell>
      <PageHeader title="Competitor Comparison" description="See how you stack up across AI platforms." />
      <div className="space-y-6 px-6 py-6 md:px-10">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <table className="w-full text-sm">
            <thead className="bg-muted/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Brand</th>
                <th className="px-5 py-3">Mentions</th>
                <th className="px-5 py-3">Avg Rank</th>
                <th className="px-5 py-3">Visibility Score</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((c) => (
                <tr key={c.brand} className={`border-t border-border ${c.isYou ? "bg-primary/5" : ""}`}>
                  <td className="px-5 py-3 font-medium">
                    {c.brand}
                    {c.isYou && <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-primary">You</span>}
                  </td>
                  <td className="px-5 py-3">{c.mentions.toLocaleString()}</td>
                  <td className="px-5 py-3">#{c.avgRank}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-muted/60">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-fuchsia-500"
                          style={{ width: `${c.visibility}%` }}
                        />
                      </div>
                      <span className="text-xs text-foreground/80">{c.visibility}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-medium text-foreground/80">Visibility Comparison</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <BarChart data={competitors}>
                  <CartesianGrid stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="brand" stroke="hsl(240 4% 46%)" fontSize={11} />
                  <YAxis stroke="hsl(240 4% 46%)" fontSize={11} />
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(240 5% 88%)", borderRadius: 8 }} />
                  <Bar dataKey="visibility" fill="#a855f7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="mb-4 text-sm font-medium text-foreground/80">Ranking Comparison (lower is better)</h3>
            <div className="h-72">
              <ResponsiveContainer>
                <LineChart data={rankTrend}>
                  <CartesianGrid stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="week" stroke="hsl(240 4% 46%)" fontSize={11} />
                  <YAxis reversed stroke="hsl(240 4% 46%)" fontSize={11} domain={[1, 4]} />
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(240 5% 88%)", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey={brandName} stroke="#7c3aed" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="Acme Cloud" stroke="#10a37f" strokeWidth={2} />
                  <Line type="monotone" dataKey="Nimbus Co" stroke="#4285f4" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
