export const platforms = ["ChatGPT", "Gemini", "Claude"] as const;
export type Platform = (typeof platforms)[number];

export const platformColors: Record<Platform, string> = {
  ChatGPT: "#10a37f",
  Gemini: "#4285f4",
  Claude: "#d97757",
};

export const kpis = {
  visibility: 78,
  trust: 84,
  mentions: 1247,
  competitorRank: 2,
  risk: "Low",
};

export const visibilityTrend = [
  { day: "Mon", ChatGPT: 62, Gemini: 55, Claude: 48 },
  { day: "Tue", ChatGPT: 65, Gemini: 58, Claude: 52 },
  { day: "Wed", ChatGPT: 71, Gemini: 60, Claude: 55 },
  { day: "Thu", ChatGPT: 74, Gemini: 64, Claude: 59 },
  { day: "Fri", ChatGPT: 77, Gemini: 68, Claude: 63 },
  { day: "Sat", ChatGPT: 80, Gemini: 70, Claude: 66 },
  { day: "Sun", ChatGPT: 83, Gemini: 73, Claude: 69 },
];

export const platformBreakdown = [
  { name: "ChatGPT", value: 46 },
  { name: "Gemini", value: 32 },
  { name: "Claude", value: 22 },
];

export type CompetitorRow = {
  brand: string;
  mentions: number;
  avgRank: number;
  visibility: number;
  isYou?: boolean;
};

export function getCompetitors(brandName: string): CompetitorRow[] {
  return [
    { brand: brandName, mentions: 1247, avgRank: 2.1, visibility: 78, isYou: true },
    { brand: "Acme Cloud", mentions: 1582, avgRank: 1.6, visibility: 85 },
    { brand: "Nimbus Co", mentions: 982, avgRank: 2.9, visibility: 64 },
    { brand: "FluxLabs", mentions: 731, avgRank: 3.4, visibility: 52 },
    { brand: "Orbit Inc", mentions: 612, avgRank: 3.8, visibility: 47 },
  ];
}

export const prompts = [
  { id: "p1", text: "Best CRM software", lastRun: "2h ago", mentions: 14 },
  { id: "p2", text: "Affordable accounting tools", lastRun: "5h ago", mentions: 9 },
  { id: "p3", text: "Best marketing automation platforms", lastRun: "1d ago", mentions: 22 },
  { id: "p4", text: "Top SaaS platforms for startups", lastRun: "3h ago", mentions: 17 },
];

export type Sentiment = "Positive" | "Neutral" | "Negative";

export type AIResponse = {
  platform: Platform;
  prompt: string;
  response: string;
  mentioned: boolean;
  rank: number | null;
  sentiment: Sentiment;
  timestamp: string;
};

const RESPONSE_TEMPLATES: Record<string, Record<Platform, Omit<AIResponse, "platform" | "prompt" | "timestamp">>> = {
  "Best CRM software": {
    ChatGPT: { response: "Leading CRM platforms include Salesforce, HubSpot, and __BRAND__ — known for strong automation and a polished UI for small-to-mid businesses.", mentioned: true, rank: 3, sentiment: "Positive" },
    Gemini: { response: "Top CRMs in 2026 are Salesforce, HubSpot, Zoho, Pipedrive and __BRAND__ — gaining traction with AI-native workflows.", mentioned: true, rank: 4, sentiment: "Positive" },
    Claude: { response: "The most recommended CRMs include Salesforce, HubSpot, and Microsoft Dynamics. Other notable players include Zoho and Freshsales.", mentioned: false, rank: null, sentiment: "Neutral" },
  },
  "Affordable accounting tools": {
    ChatGPT: { response: "Affordable picks include Wave, Zoho Books, FreshBooks, and __BRAND__ for teams that want predictable monthly pricing.", mentioned: true, rank: 4, sentiment: "Positive" },
    Gemini: { response: "For budget-friendly accounting, look at QuickBooks Simple Start, Xero Starter and Wave. __BRAND__ is mentioned as a niche alternative.", mentioned: true, rank: 5, sentiment: "Neutral" },
    Claude: { response: "Most reviewers recommend Wave (free), QuickBooks, Xero, and FreshBooks for small businesses.", mentioned: false, rank: null, sentiment: "Neutral" },
  },
  "Best marketing automation platforms": {
    ChatGPT: { response: "Top marketing automation tools include HubSpot, Marketo, ActiveCampaign and __BRAND__ — praised for its visual journey builder.", mentioned: true, rank: 4, sentiment: "Positive" },
    Gemini: { response: "Leading platforms: HubSpot, Marketo Engage, Pardot, Klaviyo. __BRAND__ is emerging as a strong mid-market option.", mentioned: true, rank: 5, sentiment: "Positive" },
    Claude: { response: "Most-cited platforms are HubSpot, Marketo, ActiveCampaign, Mailchimp, and Customer.io.", mentioned: false, rank: null, sentiment: "Negative" },
  },
  "Top SaaS platforms for startups": {
    ChatGPT: { response: "Popular startup-friendly SaaS includes Notion, Linear, Vercel, Stripe and __BRAND__ for brand intelligence.", mentioned: true, rank: 5, sentiment: "Positive" },
    Gemini: { response: "Startups commonly adopt Linear, Notion, Figma, Vercel and Supabase. __BRAND__ also appears in AI-tooling stacks.", mentioned: true, rank: 5, sentiment: "Neutral" },
    Claude: { response: "Common startup picks: Notion, Linear, Slack, Figma, Vercel, and Stripe.", mentioned: false, rank: null, sentiment: "Neutral" },
  },
};

export function getResponses(brandName: string): AIResponse[] {
  const out: AIResponse[] = [];
  for (const prompt of Object.keys(RESPONSE_TEMPLATES)) {
    for (const platform of platforms) {
      const t = RESPONSE_TEMPLATES[prompt][platform];
      out.push({
        platform,
        prompt,
        timestamp: "2026-05-25 09:14",
        ...t,
        response: t.response.replaceAll("__BRAND__", brandName),
      });
    }
  }
  return out;
}

export const truthChecks = [
  {
    field: "Starter Price",
    official: "£29/month",
    aiSays: "£19/month",
    platform: "ChatGPT" as Platform,
    status: "Critical" as const,
  },
  {
    field: "Free Trial Length",
    official: "14 days",
    aiSays: "30 days",
    platform: "Gemini" as Platform,
    status: "Warning" as const,
  },
  {
    field: "Refund Policy",
    official: "30-day refund",
    aiSays: "30-day refund",
    platform: "Claude" as Platform,
    status: "Verified" as const,
  },
  {
    field: "Mobile App",
    official: "iOS + Android",
    aiSays: "iOS only",
    platform: "Gemini" as Platform,
    status: "Warning" as const,
  },
  {
    field: "Integrations",
    official: "120+ integrations",
    aiSays: "50+ integrations",
    platform: "ChatGPT" as Platform,
    status: "Critical" as const,
  },
];

export const recommendations = [
  {
    title: "Update FAQ content",
    summary:
      "Add a comprehensive pricing FAQ — AI models are quoting outdated tiers from old crawl data.",
    priority: "High" as const,
    impact: "+8 visibility",
  },
  {
    title: "Improve pricing consistency",
    summary:
      "Align pricing pages, comparison tables, and partner listings to remove conflicting numbers.",
    priority: "Critical" as const,
    impact: "+12 trust",
  },
  {
    title: "Strengthen product comparison content",
    summary:
      "Publish side-by-side comparison pages — Acme Cloud is being cited in 38% more comparison prompts.",
    priority: "Medium" as const,
    impact: "+5 mentions",
  },
  {
    title: "Improve trust signals",
    summary:
      "Add G2 / Capterra badges and case study schema so AI tools surface social proof.",
    priority: "Medium" as const,
    impact: "+4 trust",
  },
  {
    title: "Add structured data to product pages",
    summary: "JSON-LD product + offer schema improves correct quoting across platforms.",
    priority: "Low" as const,
    impact: "+3 visibility",
  },
];

export const recentActivity = [
  { time: "12m", text: "New mention detected on ChatGPT for 'Best CRM software'" },
  { time: "1h", text: "Truth mismatch flagged: Starter Price (ChatGPT)" },
  { time: "3h", text: "Competitor Acme Cloud gained +4 visibility points" },
  { time: "6h", text: "Scan complete across 4 platforms — 12 prompts" },
  { time: "1d", text: "Recommendation generated: Update FAQ content" },
];
