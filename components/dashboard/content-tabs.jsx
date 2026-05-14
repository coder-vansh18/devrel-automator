'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Copy, RefreshCw, Sparkles } from 'lucide-react'
import { mockContent } from '@/lib/mock-data'
import { platformTabs } from '@/lib/platform-tabs'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { useState } from 'react'

/**
 * @param {object} props
 * @param {Record<string, { platform: string, content: string, score: number }> | null} [props.contentPack]
 * @param {(platformKey?: string) => Promise<void>} [props.onRegeneratePack]
 */
export function ContentTabs({ contentPack = null, onRegeneratePack }) {
  const [regenerating, setRegenerating] = useState(null)

  const source = contentPack ?? mockContent

  const copy = (text, label) => {
    navigator.clipboard.writeText(text)
    toast.success(`Copied ${label} to clipboard`, { description: 'Ready to paste into your editor' })
  }

  const regen = async (key) => {
    setRegenerating(key)
    try {
      if (onRegeneratePack) {
        await onRegeneratePack(key)
      } else {
        await new Promise((r) => setTimeout(r, 1500))
        toast.success('Regenerated successfully', { description: 'New variant ready' })
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Regeneration failed'
      toast.error('Regeneration failed', { description: msg })
    } finally {
      setRegenerating(null)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass border-white/10 p-6 md:p-8">
        <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30">
              <Sparkles className="h-4 w-4 text-violet-300" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">Generated Content</h2>
              <p className="text-xs text-muted-foreground">5 platform-tuned variants · Click to view each</p>
            </div>
          </div>
          <Badge variant="outline" className="glass border-emerald-500/30 text-emerald-400 gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            All 5 ready
          </Badge>
        </div>

        <Tabs defaultValue="twitter" className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 bg-transparent h-auto p-0 mb-6">
            {platformTabs.map((p) => (
              <TabsTrigger key={p.key} value={p.key} className={p.tabSurfaceClassName}>
                <p.icon className={`h-4 w-4 ${p.color}`} />
                <span className="text-xs font-medium">{p.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {platformTabs.map((p) => {
            const data = source[p.key]
            if (!data) return null
            return (
              <TabsContent key={p.key} value={p.key} className="mt-0">
                <div className="glass rounded-xl border border-white/10 overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/[0.02]">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br ${p.headerGradient} border border-white/10`}
                      >
                        <p.icon className={`h-4 w-4 ${p.color}`} />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{data.platform}</div>
                        <div className="text-xs text-muted-foreground">
                          Score:{' '}
                          <span className="text-emerald-400 font-mono font-semibold">{data.score}/100</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="glass border-white/10 gap-1.5"
                        onClick={() => regen(p.key)}
                        disabled={regenerating === p.key}
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${regenerating === p.key ? 'animate-spin' : ''}`} />
                        Regenerate
                      </Button>
                      <Button
                        size="sm"
                        className="gap-1.5 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border-0 text-white"
                        onClick={() => copy(data.content, p.label)}
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </Button>
                    </div>
                  </div>
                  <div className="p-5 md:p-6 max-h-[420px] overflow-y-auto">
                    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground/90">
                      {data.content}
                    </pre>
                  </div>
                </div>
              </TabsContent>
            )
          })}
        </Tabs>
      </Card>
    </motion.div>
  )
}
