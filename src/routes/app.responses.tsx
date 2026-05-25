import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getResponses,
  platforms,
  platformColors,
  type Sentiment,
} from "@/lib/mock-data";
import { useBrandName } from "@/lib/brand";
import { Bot, Check, X, Smile, Meh, Frown, TrendingUp, Trophy } from "lucide-react";

export const Route = createFileRoute("/app/responses")({ component: Responses });

const sentimentStyles: Record<Sentiment, { class: string; Icon: typeof Smile }> = {
  Positive: { class: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30", Icon: Smile },
  Neutral: { class: "bg-slate-500/10 text-slate-700 border-slate-500/30", Icon: Meh },
  Negative: { class: "bg-rose-500/10 text-rose-700 border-rose-500/30", Icon: Frown },
};

function Responses() {
  const brandName = useBrandName();
  const all = useMemo(() => getResponses(brandName), [brandName]);
  const promptOptions = useMemo(
    () => Array.from(new Set(all.map((r) => r.prompt))),
    [all],
  );
  const [prompt, setPrompt] = useState(promptOptions[0]);

  const filtered = all.filter((r) => r.prompt === prompt);
  const mentionedCount = filtered.filter((r) => r.mentioned).length;

  return (
    <AppShell>
      <PageHeader
        title="AI Responses"
        description={`See exactly how AI platforms describe ${brandName} in real prompts.`}
      />
      <div className="space-y-6 px-6 py-6 md:px-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Monitored prompt
            </span>
            <Select value={prompt} onValueChange={setPrompt}>
              <SelectTrigger className="sm:w-[340px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {promptOptions.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Stat label="Platforms mentioning" value={`${mentionedCount}/${filtered.length}`} />
            <Stat label="Last scan" value="9:14 AM" />
          </div>
        </div>

        <Tabs defaultValue={platforms[0]}>
          <TabsList>
            {platforms.map((p) => (
              <TabsTrigger key={p} value={p}>
                {p}
              </TabsTrigger>
            ))}
          </TabsList>
          {platforms.map((p) => {
            const r = filtered.find((x) => x.platform === p)!;
            const S = sentimentStyles[r.sentiment];
            return (
              <TabsContent key={p} value={p} className="mt-4 space-y-4">
                <div className="rounded-2xl border border-border bg-card/80 p-6 shadow-sm backdrop-blur">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-11 w-11 place-items-center rounded-xl"
                        style={{ backgroundColor: platformColors[p] + "22" }}
                      >
                        <Bot className="h-5 w-5" style={{ color: platformColors[p] }} />
                      </span>
                      <div>
                        <div className="font-semibold">{p}</div>
                        <div className="text-xs text-muted-foreground">
                          {r.timestamp} · monitored prompt
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {r.mentioned ? (
                        <Badge className="border-emerald-500/30 bg-emerald-500/10 text-emerald-700">
                          <Check className="h-3 w-3" /> Mention detected
                        </Badge>
                      ) : (
                        <Badge className="border-rose-500/30 bg-rose-500/10 text-rose-700">
                          <X className="h-3 w-3" /> Not mentioned
                        </Badge>
                      )}
                      {r.rank && (
                        <Badge className="border-primary/30 bg-primary/10 text-primary">
                          <Trophy className="h-3 w-3" /> Rank #{r.rank}
                        </Badge>
                      )}
                      <Badge className={S.class}>
                        <S.Icon className="h-3 w-3" /> {r.sentiment}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Prompt sent
                    </div>
                    <div className="mt-1 text-sm">{r.prompt}</div>
                  </div>
                  <div className="mt-3 rounded-xl border border-border bg-background p-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      AI response
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">
                      {highlight(r.response, brandName)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-sm">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <div>
                    <div className="font-medium text-foreground">Insight</div>
                    <p className="mt-0.5 text-muted-foreground">
                      {r.mentioned
                        ? `${brandName}'s visibility on ${p} improved compared to the previous scan.`
                        : `${brandName} isn't surfacing on ${p} for this prompt yet — consider adding structured comparison content.`}
                    </p>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-right">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="text-sm font-semibold">{value}</div>
    </div>
  );
}

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

function highlight(text: string, brand: string) {
  if (!brand) return text;
  const parts = text.split(new RegExp(`(${brand})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === brand.toLowerCase() ? (
      <mark key={i} className="rounded bg-primary/15 px-1 text-primary">
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}
