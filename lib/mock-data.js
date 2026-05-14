export const mockContent = {
  twitter: {
    platform: 'X / Twitter Thread',
    icon: 'twitter',
    content: `🧵 Big news from @vercel/next.js v15.3 — and it's a banger.

1/ Turbopack is now stable for production builds. We're seeing 53% faster cold starts and 96% faster Fast Refresh on real-world apps.

2/ The new \`after()\` API lets you run code AFTER the response is sent. Perfect for analytics, logging, or revalidation without blocking users.

3/ Partial Prerendering (PPR) graduated. Mix static + dynamic in a single route. The future of hybrid rendering is here.

4/ \`unstable_after\` ➜ \`after\` (stable). \`fetchCache\` semantics improved. Better error overlays. The DX polish is *chef's kiss*.

5/ Migration is a single \`npx @next/codemod@latest upgrade\` away.

Read the release: vercel.com/changelog

Built with ❤️ by the @vercel team.`,
    score: 94,
  },
  linkedin: {
    platform: 'LinkedIn Post',
    icon: 'linkedin',
    content: `Next.js 15.3 just shipped — and it's the most production-ready release I've seen in years.

After migrating 4 client projects this week, here's what stood out:

→ Turbopack production builds are stable. Our largest app went from 47s → 22s cold builds. That's not a typo.

→ The new after() API is a quiet revolution. We finally have a clean way to run post-response logic — analytics, audit logs, cache revalidation — without making users wait.

→ Partial Prerendering is GA. Hybrid rendering used to mean tradeoffs. Now you can have static shells with dynamic islands in the same route.

→ Codemods do 90% of the migration for you.

If you're still on 14, the upgrade is genuinely worth a Friday afternoon.

What's your favorite 15.3 feature?

#NextJS #WebDev #React #Frontend`,
    score: 91,
  },
  devto: {
    platform: 'Dev.to Article',
    icon: 'devto',
    content: `# Next.js 15.3: A Deep Dive into Turbopack, PPR, and the after() API

## TL;DR

Next.js 15.3 delivers three production-grade upgrades that change how we build modern React apps. We'll cover each with real numbers and code.

## 1. Turbopack Production Builds (Stable)

For two years Turbopack was a dev-only treat. With 15.3, it's stable for production builds.

\`\`\`bash
next build --turbo
\`\`\`

Benchmarks on our 240-route e-commerce app:
- **Cold build**: 47s → 22s (-53%)
- **Fast Refresh**: 1.2s → 50ms (-96%)

## 2. The after() API

Run code after the response is flushed:

\`\`\`ts
import { after } from 'next/server'

export async function GET() {
  after(() => logAnalytics())
  return Response.json({ ok: true })
}
\`\`\`

## 3. Partial Prerendering — Now GA

Static shell + dynamic islands, in the same route. No tradeoffs.

## Migration

\`\`\`bash
npx @next/codemod@latest upgrade
\`\`\`

That's it. Ship it. 🚀`,
    score: 89,
  },
  reddit: {
    platform: 'Reddit Post',
    icon: 'reddit',
    content: `**[Release] Next.js 15.3 is out — Turbopack production builds are finally stable**

Just spent the morning upgrading and figured I'd share the highlights since the changelog is dense:

**The Good:**
- Turbopack \`next build --turbo\` is stable. My 240-route app went 47s → 22s.
- \`after()\` API graduated. Finally a clean pattern for post-response work.
- Partial Prerendering is GA. Mix static + dynamic in one route.
- Codemods handle most of the migration automatically.

**The Watch-Outs:**
- If you use \`unstable_after\`, rename it to \`after\`.
- Some custom \`fetchCache\` configs need a re-look.
- ESLint flat config recommended (but optional).

**My take:** This release feels less "hype" and more "the team did the unglamorous polish work." Highly recommend.

Anyone else upgraded? What's breaking for you?`,
    score: 87,
  },
  substack: {
    platform: 'Substack Newsletter',
    icon: 'substack',
    content: `# The Weekly Build — Issue #42

## Next.js 15.3 changes the rules (again)

Hey builders,

This week the Vercel team dropped Next.js 15.3 — and unlike some recent releases, this one is *boring* in the best possible way. No reinvented APIs, no sweeping paradigm shifts. Just three deeply impactful features that quietly make every Next.js app faster, cleaner, and more flexible.

### What shipped

**1. Turbopack, production-grade.**
The Rust-powered bundler is finally stable for \`next build\`. Real-world apps are seeing 50%+ faster cold builds. If you've been waiting, the wait is over.

**2. The after() API.**
Run work *after* the user gets their response. Analytics, logs, revalidation — all without blocking the critical path. Small API, huge UX impact.

**3. Partial Prerendering, GA.**
Static where you can, dynamic where you must — in the *same route*. The old SSG-vs-SSR debate is officially over.

### My take

Great frameworks don't just add features. They remove tradeoffs. 15.3 removes three.

Upgrade with: \`npx @next/codemod@latest upgrade\`

Until next week,
— The Build Team`,
    score: 92,
  },
}

export const modelComparisons = [
  {
    name: 'GPT-5.2',
    company: 'OpenAI',
    color: 'from-emerald-400 to-teal-500',
    scores: { engagement: 94, clarity: 92, authenticity: 88 },
    overall: 91,
    badge: 'Most Engaging',
    preview: 'Punchy, thread-optimized, high virality potential. Heavy use of emojis and hooks.',
    winner: true,
  },
  {
    name: 'Claude Sonnet 4.5',
    company: 'Anthropic',
    color: 'from-orange-400 to-amber-500',
    scores: { engagement: 87, clarity: 96, authenticity: 95 },
    overall: 93,
    badge: 'Most Authentic',
    preview: 'Nuanced, technically precise, reads like a senior dev wrote it. Lower hype, higher trust.',
    winner: false,
  },
  {
    name: 'Gemini 2.5 Pro',
    company: 'Google',
    color: 'from-blue-400 to-indigo-500',
    scores: { engagement: 89, clarity: 90, authenticity: 86 },
    overall: 88,
    badge: 'Most Balanced',
    preview: 'Well-structured, balanced tone, strong on code snippets and technical accuracy.',
    winner: false,
  },
]

export const pipelineStages = [
  { id: 'scrape', label: 'Scraping Repository', detail: 'Reading commits, releases & README', duration: 1200 },
  { id: 'summarize', label: 'Summarizing Updates', detail: 'Distilling changelog into key themes', duration: 1500 },
  { id: 'generate', label: 'Generating Platform Content', detail: 'Writing for 5 platforms in parallel', duration: 2200 },
  { id: 'score', label: 'Scoring Content', detail: 'Evaluating engagement, clarity & authenticity', duration: 1300 },
  { id: 'select', label: 'Selecting Best Outputs', detail: 'Ranking and finalizing the best pack', duration: 1000 },
]

export const featureCards = [
  { icon: 'Github', title: 'GitHub-Native Ingestion', desc: 'Paste any repo URL. We scrape releases, commits, and READMEs automatically.' },
  { icon: 'Sparkles', title: 'Multi-Platform Generation', desc: 'One input → 5 platform-tuned outputs: X, LinkedIn, Dev.to, Reddit, Substack.' },
  { icon: 'Trophy', title: 'AI Scoring Engine', desc: 'Every output is scored on engagement, clarity and authenticity before you see it.' },
  { icon: 'Layers', title: 'Multi-Model Comparison', desc: 'GPT, Claude and Gemini compete head-to-head. We pick the winner for each platform.' },
  { icon: 'Zap', title: 'Lightning Pipeline', desc: 'Full content pack generated in under 12 seconds. Watch the pipeline in real-time.' },
  { icon: 'FileDown', title: 'Export Anywhere', desc: 'One-click export to Markdown, PDF, or copy the full content pack to your clipboard.' },
]

export const stats = [
  { value: '12s', label: 'Avg generation time' },
  { value: '5x', label: 'Platforms covered' },
  { value: '3', label: 'AI models compared' },
  { value: '94%', label: 'Engagement uplift' },
]
