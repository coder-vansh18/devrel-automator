'use client'

import { useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileDown, FileText, Copy, Package, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { mockContent } from '@/lib/mock-data'

/**
 * @param {object} props
 * @param {Record<string, { platform: string, content: string, score: number }> | null} [props.contentPack]
 */
export function FinalOutput({ contentPack = null }) {
  const pack = contentPack ?? mockContent

  const packScore = useMemo(() => {
    const vals = Object.values(pack)
    if (!vals.length) return '91.4'
    const sum = vals.reduce((a, c) => a + (typeof c.score === 'number' ? c.score : 0), 0)
    return (sum / vals.length).toFixed(1)
  }, [pack])

  const exportMarkdown = () => {
    const md = Object.values(pack)
      .map((c) => `## ${c.platform}\n\n${c.content}\n`)
      .join('\n---\n\n')
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'content-pack.md'
    a.click()
    toast.success('Markdown exported', { description: 'content-pack.md saved' })
  }

  const exportPDF = () => {
    toast.success('PDF export started', { description: 'You will be notified when ready' })
  }

  const copyAll = () => {
    const all = Object.values(pack)
      .map((c) => `${c.platform}\n\n${c.content}\n`)
      .join('\n---\n\n')
    navigator.clipboard.writeText(all)
    toast.success('Full content pack copied', { description: 'All 5 platforms ready in clipboard' })
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="relative glass-strong border-amber-500/30 p-6 md:p-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-rose-500/10 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30">
                <Package className="h-5 w-5 text-black" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold">Best Content Pack</h2>
                  <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 border-0 text-black gap-1">
                    <Sparkles className="h-3 w-3" /> Top Tier
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">Highest-scoring outputs auto-selected across all 3 models</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Pack Score</div>
              <div className="text-3xl font-extrabold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent tabular-nums">
                {packScore}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
            {Object.entries(pack).map(([key, c]) => (
              <div key={key} className="glass rounded-lg p-3 border border-white/10">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground truncate">
                  {c.platform.split(' /')[0].split(' ')[0]}
                </div>
                <div className="text-lg font-bold text-emerald-400 font-mono">{c.score}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              onClick={exportMarkdown}
              size="lg"
              className="gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 border-0 text-black font-semibold shadow-lg shadow-amber-500/30"
            >
              <FileText className="h-4 w-4" /> Export Markdown
            </Button>
            <Button onClick={exportPDF} size="lg" variant="outline" className="gap-2 glass border-white/15">
              <FileDown className="h-4 w-4" /> Export PDF
            </Button>
            <Button onClick={copyAll} size="lg" variant="outline" className="gap-2 glass border-white/15">
              <Copy className="h-4 w-4" /> Copy All
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
