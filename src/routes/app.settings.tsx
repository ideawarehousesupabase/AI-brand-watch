import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/lib/auth";
import { platforms } from "@/lib/mock-data";
import { toast } from "sonner";
import { useState } from "react";

export const Route = createFileRoute("/app/settings")({ component: Settings });

function Settings() {
  const { user } = useAuth();
  const [selected, setSelected] = useState<string[]>([...platforms]);
  const [compact, setCompact] = useState(false);
  const [emailDigest, setEmailDigest] = useState(true);

  return (
    <AppShell>
      <PageHeader title="Settings" description="Profile, monitoring and UI preferences." />
      <div className="space-y-6 px-6 py-6 md:px-10">
        <Card title="Profile">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label className="mb-1.5 block">Full name</Label>
              <Input defaultValue={user?.fullName} />
            </div>
            <div>
              <Label className="mb-1.5 block">Email</Label>
              <Input defaultValue={user?.email} readOnly />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button onClick={() => toast.success("Profile updated")} className="bg-gradient-to-r from-indigo-500 to-fuchsia-500">
              Save changes
            </Button>
          </div>
        </Card>

        <Card title="Monitored AI Platforms">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {platforms.map((p) => {
              const active = selected.includes(p);
              return (
                <label
                  key={p}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 ${
                    active ? "border-fuchsia-500/40 bg-fuchsia-500/10" : "border-border bg-muted/60"
                  }`}
                >
                  <Checkbox
                    checked={active}
                    onCheckedChange={() =>
                      setSelected((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]))
                    }
                  />
                  <span className="text-sm font-medium">{p}</span>
                </label>
              );
            })}
          </div>
        </Card>

        <Card title="UI Preferences">
          <div className="space-y-4">
            <Row label="Compact mode" hint="Tighter spacing across dashboards.">
              <Switch checked={compact} onCheckedChange={setCompact} />
            </Row>
            <Row label="Weekly email digest" hint="Get a summary every Monday.">
              <Switch checked={emailDigest} onCheckedChange={setEmailDigest} />
            </Row>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}
function Row({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border bg-muted/60 px-4 py-3">
      <div>
        <div className="text-sm font-medium">{label}</div>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </div>
      {children}
    </div>
  );
}
