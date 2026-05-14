'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { BadgeCheck, Sparkles, Wand2, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

export function InputSection({ onGenerate, isGenerating, isFetchingRepo = false }) {
  const [repoUrl, setRepoUrl] = useState('https://github.com/vercel/next.js')
  const [changelog, setChangelog] = useState('')

  const busy = Boolean(isGenerating || isFetchingRepo)

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Card className="glass border-white/10 overflow-hidden relative">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="p-6 md:p-8 relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30">
              <Wand2 className="h-4 w-4 text-violet-300" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Source Input</h2>
              <p className="text-xs text-muted-foreground">Paste a repo URL or drop in a raw changelog</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">GitHub Repository URL</Label>
              <div className="relative">
                <BadgeCheck className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/owner/repo"
                  className="pl-10 glass border-white/10 h-11 focus:border-violet-500/50 font-mono text-sm"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Or paste changelog</Label>
              <Textarea
                value={changelog}
                onChange={(e) => setChangelog(e.target.value)}
                placeholder="## v1.0.0&#10;- Added support for...&#10;- Fixed bug in..."
                className="glass border-white/10 h-11 min-h-[44px] focus:border-violet-500/50 font-mono text-sm resize-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
            <div className="flex flex-wrap gap-2">
              {['Last 5 commits', 'Latest release', 'Past 7 days', 'Custom range'].map((p) => (
                <button
                  key={p}
                  className="text-xs px-3 py-1.5 rounded-full glass border border-white/10 hover:border-violet-500/40 text-muted-foreground hover:text-foreground transition"
                >
                  {p}
                </button>
              ))}
            </div>
            <Button
              onClick={() => onGenerate({ repoUrl, changelog })}
              disabled={busy}
              size="lg"
              className="gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border-0 text-white shadow-lg shadow-violet-500/30 min-w-[180px]"
            >
              {isFetchingRepo ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Fetching repository…
                </>
              ) : isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Generating…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Generate Content Pack
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
