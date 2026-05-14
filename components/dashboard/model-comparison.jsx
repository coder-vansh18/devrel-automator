'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Crown, Layers } from 'lucide-react'
import { motion } from 'framer-motion'
import { modelComparisons } from '@/lib/mock-data'

export function ModelComparison() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass border-white/10 p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative">
          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
            <Layers className="h-4 w-4 text-blue-300" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Multi-Model Comparison</h2>
            <p className="text-xs text-muted-foreground">Three frontier models, one winning output</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {modelComparisons.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-5 border transition-all ${
                m.winner
                  ? 'glass-strong border-amber-500/50 glow-sm'
                  : 'glass border-white/10 hover:border-white/20'
              }`}
            >
              {m.winner && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-500 border-0 text-black gap-1 shadow-lg">
                  <Crown className="h-3 w-3" /> Winner
                </Badge>
              )}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-muted-foreground">{m.company}</div>
                  <div className="font-bold text-lg">{m.name}</div>
                </div>
                <div className={`text-3xl font-extrabold bg-gradient-to-br ${m.color} bg-clip-text text-transparent tabular-nums`}>
                  {m.overall}
                </div>
              </div>
              <Badge variant="outline" className="mb-4 text-xs border-white/15">{m.badge}</Badge>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4 min-h-[3rem]">{m.preview}</p>
              <div className="space-y-2.5">
                {Object.entries(m.scores).map(([k, v]) => (
                  <div key={k}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground capitalize">{k}</span>
                      <span className="font-mono font-semibold">{v}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${v}%` }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                        className={`h-full bg-gradient-to-r ${m.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  )
}
