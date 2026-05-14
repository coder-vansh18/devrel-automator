'use client'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowRight, BadgeCheck, Sparkles, Play } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-br from-violet-600/30 via-purple-600/20 to-blue-600/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <Badge variant="outline" className="glass mb-6 px-4 py-1.5 text-xs font-medium border-white/20">
            <Sparkles className="h-3 w-3 mr-2 text-violet-400" />
            <span className="text-muted-foreground">Now generating with</span>
            <span className="ml-1.5 text-gradient font-semibold">GPT-5.2, Claude 4.5 & Gemini 2.5</span>
          </Badge>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6">
            Turn GitHub Updates Into
            <br />
            <span className="text-gradient">Viral Dev Content</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Paste a repo URL or changelog. Get platform-perfect threads, posts, articles and newsletters — scored, ranked and ready to ship in under 12 seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link href="/dashboard">
              <Button size="lg" className="group bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border-0 text-white px-8 h-12 shadow-xl shadow-violet-500/30">
                Start Generating Free
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="glass border-white/15 hover:bg-white/10 h-12 px-8 gap-2">
              <Play className="h-4 w-4" />
              Watch 90s Demo
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> 12s avg pipeline</span>
            <span className="flex items-center gap-2"><BadgeCheck className="h-3.5 w-3.5" /> Works with any public repo</span>
            <span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" /> 3 frontier models</span>
          </div>
        </motion.div>

        {/* Floating preview card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 relative max-w-5xl mx-auto"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/30 via-fuchsia-600/30 to-blue-600/30 rounded-3xl blur-2xl" />
          <div className="relative glass-strong rounded-2xl border border-white/15 overflow-hidden shadow-2xl">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-black/40">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs text-muted-foreground font-mono">devrel.ai/dashboard</span>
            </div>
            <div className="p-6 md:p-10 bg-gradient-to-br from-black/40 to-violet-950/20">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Input</div>
                  <div className="glass rounded-lg p-4 font-mono text-sm">
                    <span className="text-violet-400">github.com/</span>
                    <span className="text-white">vercel/next.js</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {['Scraping', 'Summarizing', 'Generating', 'Scoring', 'Selecting'].map((s, i) => (
                      <div key={s} className="flex items-center gap-1.5 text-xs glass rounded-full px-3 py-1">
                        <span className={`h-1.5 w-1.5 rounded-full ${i < 3 ? 'bg-emerald-400' : i === 3 ? 'bg-violet-400 animate-pulse' : 'bg-muted-foreground/40'}`} />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Output</div>
                  <div className="glass rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">X / Twitter Thread</span>
                      <span className="text-xs text-emerald-400 font-mono">94/100</span>
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">🧵 Big news from @vercel/next.js v15.3 — Turbopack production builds just shipped...</div>
                  </div>
                  <div className="glass rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">Dev.to Article</span>
                      <span className="text-xs text-emerald-400 font-mono">89/100</span>
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">A deep-dive into Turbopack, PPR, and the new after() API...</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
