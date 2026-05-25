import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { prompts as seed } from "@/lib/mock-data";
import { useState } from "react";
import { Plus, Trash2, Play, Activity } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/prompts")({ component: Prompts });

function Prompts() {
  const [list, setList] = useState(seed);
  const [text, setText] = useState("");
  return (
    <AppShell>
      <PageHeader title="Prompt Monitoring" description="Manage the prompts we scan across AI platforms.">
        <Button
          onClick={() => toast.success("Scan started across all platforms")}
          className="bg-gradient-to-r from-indigo-500 to-fuchsia-500"
        >
          <Play className="mr-2 h-4 w-4" /> Run Scan
        </Button>
      </PageHeader>
      <div className="space-y-6 px-6 py-6 md:px-10">
        <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 sm:flex-row">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a prompt to monitor, e.g. 'Best CRM for startups'"
            className="flex-1"
            maxLength={200}
          />
          <Button
            onClick={() => {
              const v = text.trim();
              if (!v) return;
              setList([{ id: crypto.randomUUID(), text: v, lastRun: "—", mentions: 0 }, ...list]);
              setText("");
              toast.success("Prompt added");
            }}
            variant="secondary"
          >
            <Plus className="mr-1 h-4 w-4" /> Add prompt
          </Button>
        </div>

        <div className="grid gap-3">
          {list.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-fuchsia-500/15 text-fuchsia-300">
                  <Activity className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-medium">{p.text}</div>
                  <div className="text-xs text-muted-foreground">Last run {p.lastRun} · {p.mentions} mentions</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="secondary" onClick={() => toast.success(`Scanning "${p.text}"`)}>
                  <Play className="mr-1 h-3 w-3" /> Run
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setList((l) => l.filter((x) => x.id !== p.id))}
                  className="text-rose-400 hover:bg-rose-500/10 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
