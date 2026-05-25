import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import {
  kpis,
  visibilityTrend,
  getCompetitors,
  platformBreakdown,
  platformColors,
  recentActivity,
  platforms,
} from "@/lib/mock-data";
import { useBrandName } from "@/lib/brand";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { Eye, ShieldCheck, MessageSquare, Trophy, AlertTriangle, Bot } from "lucide-react";

export const Route = createFileRoute("/app/dashboard")({ component: Dashboard });

const kpiCards = [
  { label: "Visibility Score", value: kpis.visibility, suffix: "%", icon: Eye, accent: "from-indigo-500/30" },
  { label: "Trust Score", value: kpis.trust, suffix: "%", icon: ShieldCheck, accent: "from-emerald-500/30" },
  { label: "AI Mentions", value: kpis.mentions.toLocaleString(), suffix: "", icon: MessageSquare, accent: "from-fuchsia-500/30" },
  { label: "Competitor Rank", value: `#${kpis.competitorRank}`, suffix: "", icon: Trophy, accent: "from-amber-500/30" },
  { label: "Reputation Risk", value: kpis.risk, suffix: "", icon: AlertTriangle, accent: "from-rose-500/30" },
];

function Dashboard() {
  const brandName = useBrandName();
  const competitors = getCompetitors(brandName);
  return (
    <AppShell>
      <PageHeader title="Dashboard" description="Live overview of your brand across AI platforms." />
      <div className="space-y-6 px-6 py-6 md:px-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {kpiCards.map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className={`relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${k.accent} via-card to-card p-5 backdrop-blur`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">{k.label}</span>
                  <Icon className="h-4 w-4 text-foreground/80" />
                </div>
                <div className="mt-3 text-3xl font-semibold">
                  {k.value}
                  <span className="text-base text-muted-foreground">{k.suffix}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="Visibility Trend" className="lg:col-span-2">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visibilityTrend}>
                  <defs>
                    {platforms.map((p) => (
                      <linearGradient key={p} id={`g-${p}`} x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor={platformColors[p]} stopOpacity={0.5} />
                        <stop offset="100%" stopColor={platformColors[p]} stopOpacity={0} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="day" stroke="hsl(240 4% 46%)" fontSize={12} />
                  <YAxis stroke="hsl(240 4% 46%)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(240 5% 88%)", borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  {platforms.map((p) => (
                    <Area key={p} type="monotone" dataKey={p} stroke={platformColors[p]} fill={`url(#g-${p})`} strokeWidth={2} />
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Platform Breakdown">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={platformBreakdown} dataKey="value" innerRadius={55} outerRadius={90} paddingAngle={3}>
                    {platformBreakdown.map((p) => (
                      <Cell key={p.name} fill={platformColors[p.name as keyof typeof platformColors]} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(240 5% 88%)", borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card title="Competitor Comparison" className="lg:col-span-2">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competitors}>
                  <CartesianGrid stroke="rgba(0,0,0,0.06)" />
                  <XAxis dataKey="brand" stroke="hsl(240 4% 46%)" fontSize={12} />
                  <YAxis stroke="hsl(240 4% 46%)" fontSize={12} />
                  <Tooltip contentStyle={{ background: "white", border: "1px solid hsl(240 5% 88%)", borderRadius: 8 }} />
                  <Bar dataKey="visibility" fill="#a855f7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card title="Recent Activity">
            <ul className="space-y-3">
              {recentActivity.map((a, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-fuchsia-400" />
                  <div>
                    <div className="text-foreground">{a.text}</div>
                    <div className="text-xs text-muted-foreground">{a.time} ago</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p) => (
            <div key={p} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ backgroundColor: platformColors[p] + "33" }}>
                    <Bot className="h-4 w-4" style={{ color: platformColors[p] }} />
                  </span>
                  <div className="font-medium">{p}</div>
                </div>
                <span className="text-xs text-emerald-400">Active</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-xs text-muted-foreground">Mentions</div>
                  <div className="text-lg font-semibold">{200 + p.length * 30}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Avg rank</div>
                  <div className="text-lg font-semibold">#{(p.length % 4) + 2}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

function Card({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-card p-5 backdrop-blur ${className}`}>
      <h3 className="mb-4 text-sm font-medium text-foreground/80">{title}</h3>
      {children}
    </div>
  );
}
