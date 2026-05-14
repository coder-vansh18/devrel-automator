'use client'

import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { BadgeCheck, Sparkles, Trophy, Layers, Zap, FileDown, Code2 } from 'lucide-react'
import { featureCards } from '@/lib/mock-data'

const iconMap = { BadgeCheck, Sparkles, Trophy, Layers, Zap, FileDown, Code2 }

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-violet-400 font-semibold mb-4">
            <span className="h-px w-8 bg-violet-400/60" />
            Features
            <span className="h-px w-8 bg-violet-400/60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Everything DevRel teams need,<br />
            <span className="text-gradient">automated end-to-end.</span>
          </h2>
          <p className="text-muted-foreground">From repo to ready-to-ship content in a single click.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featureCards.map((feat, i) => {
            const Icon = iconMap[feat.icon] || Sparkles
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <Card className="group relative h-full glass border-white/10 p-6 hover:border-violet-500/40 transition-all duration-300 hover:-translate-y-1 hover:glow-sm overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-violet-600/10 rounded-full blur-2xl group-hover:bg-violet-600/30 transition-all" />
                  <div className="relative">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-white/10 mb-4">
                      <Icon className="h-5 w-5 text-violet-300" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{feat.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
