'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Check, Loader2, Sparkles } from 'lucide-react'
import { pipelineStages } from '@/lib/mock-data'

export function Pipeline({ currentStage, isGenerating, stageDetailOverrides }) {
  if (!isGenerating && currentStage < 0) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
      >
        <Card className="glass border-white/10 p-6 md:p-8 overflow-hidden relative">
          <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative">
            <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30">
              <Sparkles className="h-4 w-4 text-violet-300" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Pipeline</h2>
              <p className="text-xs text-muted-foreground">Real-time progress across the generation stages</p>
            </div>
          </div>

          <div className="space-y-3 relative">
            {pipelineStages.map((stage, i) => {
              const status = i < currentStage ? 'done' : i === currentStage ? 'active' : 'pending'
              const detail =
                stageDetailOverrides && stageDetailOverrides[stage.id] != null
                  ? stageDetailOverrides[stage.id]
                  : stage.detail
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    status === 'active'
                      ? 'border-violet-500/50 bg-violet-500/5 glow-sm'
                      : status === 'done'
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-white/5 bg-white/[0.02]'
                  }`}
                >
                  <div
                    className={`relative h-10 w-10 shrink-0 rounded-xl flex items-center justify-center font-bold text-sm ${
                      status === 'done'
                        ? 'bg-emerald-500 text-white'
                        : status === 'active'
                        ? 'bg-gradient-to-br from-violet-500 to-blue-500 text-white'
                        : 'bg-white/5 text-muted-foreground border border-white/10'
                    }`}
                  >
                    {status === 'done' ? <Check className="h-5 w-5" /> : status === 'active' ? <Loader2 className="h-5 w-5 animate-spin" /> : i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`font-semibold text-sm ${status === 'pending' ? 'text-muted-foreground' : ''}`}>{stage.label}</h4>
                      <span className={`text-xs font-mono ${
                        status === 'done' ? 'text-emerald-400' : status === 'active' ? 'text-violet-300' : 'text-muted-foreground/60'
                      }`}>
                        {status === 'done' ? 'Done' : status === 'active' ? 'Running' : 'Queued'}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{detail}</p>
                    {status === 'active' && (
                      <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-gradient-to-r from-violet-500 to-blue-500 rounded-full animate-shimmer" />
                      </div>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}
