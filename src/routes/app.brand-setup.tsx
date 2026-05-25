import { createFileRoute, useRouter } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/AppShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { platforms } from "@/lib/mock-data";
import { useBrand } from "@/lib/brand";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { X, Plus } from "lucide-react";

export const Route = createFileRoute("/app/brand-setup")({ component: BrandSetup });

function BrandSetup() {
  const router = useRouter();
  const { brand, loading, save } = useBrand();
  const [brandName, setBrandName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [industry, setIndustry] = useState("");
  const [description, setDescription] = useState("");
  const [pricingDetails, setPricingDetails] = useState("");
  const [productFeatures, setProductFeatures] = useState("");
  const [policies, setPolicies] = useState("");
  const [competitors, setCompetitors] = useState<string[]>(["Acme Cloud", "Nimbus Co"]);
  const [newComp, setNewComp] = useState("");
  const [selected, setSelected] = useState<string[]>([...platforms]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!brand) return;
    setBrandName(brand.brandName ?? "");
    setWebsiteUrl(brand.websiteUrl ?? "");
    setIndustry(brand.industry ?? "");
    setDescription(brand.description ?? "");
    setPricingDetails(brand.pricingDetails ?? "");
    setProductFeatures(brand.productFeatures ?? "");
    setPolicies(brand.policies ?? "");
    setCompetitors(brand.competitors?.length ? brand.competitors : ["Acme Cloud", "Nimbus Co"]);
    setSelected(brand.monitoredPlatforms?.length ? brand.monitoredPlatforms : [...platforms]);
  }, [brand]);

  const togglePlatform = (p: string) =>
    setSelected((s) => (s.includes(p) ? s.filter((x) => x !== p) : [...s, p]));

  return (
    <AppShell>
      <PageHeader
        title="Brand Setup"
        description={brand ? "Update your brand profile — changes sync to Firestore." : "Tell us about your brand so we can monitor it accurately."}
      />
      <form
        className="space-y-8 px-6 py-8 md:px-10"
        onSubmit={async (e) => {
          e.preventDefault();
          setSaving(true);
          try {
            await save({
              brandName: brandName.trim(),
              websiteUrl: websiteUrl.trim(),
              industry: industry.trim(),
              description: description.trim(),
              pricingDetails,
              productFeatures,
              policies,
              competitors,
              monitoredPlatforms: selected,
            });
            toast.success(brand ? "Brand profile updated" : "Brand profile saved");
            router.navigate({ to: "/app/dashboard" });
          } catch (err) {
            const m = err instanceof Error ? err.message : "Failed to save";
            toast.error(m);
          } finally {
            setSaving(false);
          }
        }}
      >
        <Section title="Brand Information">
          <Grid>
            <Field label="Brand Name"><Input required placeholder="Acme Inc." value={brandName} onChange={(e) => setBrandName(e.target.value)} /></Field>
            <Field label="Website URL"><Input required placeholder="https://acme.com" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} /></Field>
            <Field label="Industry"><Input placeholder="SaaS / Marketing" value={industry} onChange={(e) => setIndustry(e.target.value)} /></Field>
            <Field label="Short Description" full>
              <Textarea rows={3} placeholder="One-line elevator pitch…" value={description} onChange={(e) => setDescription(e.target.value)} />
            </Field>
          </Grid>
        </Section>

        <Section title="Official Brand Truth" description="The source of truth AI tools should match.">
          <Grid>
            <Field label="Pricing Details" full>
              <Textarea rows={3} placeholder="Starter £29/mo, Pro £99/mo…" value={pricingDetails} onChange={(e) => setPricingDetails(e.target.value)} />
            </Field>
            <Field label="Product Features" full>
              <Textarea rows={3} placeholder="Key features…" value={productFeatures} onChange={(e) => setProductFeatures(e.target.value)} />
            </Field>
            <Field label="Policies" full>
              <Textarea rows={3} placeholder="Refunds, trial length, support hours…" value={policies} onChange={(e) => setPolicies(e.target.value)} />
            </Field>
          </Grid>
        </Section>

        <Section title="Competitors">
          <div className="flex flex-wrap gap-2">
            {competitors.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm">
                {c}
                <button
                  type="button"
                  onClick={() => setCompetitors((cs) => cs.filter((x) => x !== c))}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <Input
              value={newComp}
              onChange={(e) => setNewComp(e.target.value)}
              placeholder="Add competitor name"
              className="max-w-xs"
            />
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                const v = newComp.trim();
                if (v && !competitors.includes(v)) setCompetitors([...competitors, v]);
                setNewComp("");
              }}
            >
              <Plus className="mr-1 h-4 w-4" /> Add
            </Button>
          </div>
        </Section>

        <Section title="AI Platforms" description="Choose which AI platforms to monitor.">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {platforms.map((p) => {
              const active = selected.includes(p);
              return (
                <label
                  key={p}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition ${
                    active ? "border-primary/40 bg-primary/10" : "border-border bg-muted/40"
                  }`}
                >
                  <Checkbox checked={active} onCheckedChange={() => togglePlatform(p)} />
                  <span className="text-sm font-medium">{p}</span>
                </label>
              );
            })}
          </div>
        </Section>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving || loading} className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white">
            {saving ? "Saving…" : brand ? "Update brand" : "Save & continue"}
          </Button>
        </div>
      </form>
    </AppShell>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}
function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 md:grid-cols-2">{children}</div>;
}
function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <Label className="mb-1.5 block">{label}</Label>
      {children}
    </div>
  );
}
