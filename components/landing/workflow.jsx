'use client'

import { motion } from 'framer-motion'
import { BadgeCheck, Brain, Sparkles, Trophy, FileCheck, ArrowRight } from 'lucide-react'

const steps = [
  { icon: BadgeCheck, label: 'Ingest', desc: 'Paste GitHub URL or changelog', color: 'from-violet-500 to-purple-500' },
  { icon: Brain, label: 'Analyze', desc: 'AI parses commits & releases', color: 'from-purple-500 to-fuchsia-500' },
  { icon: Sparkles, label: 'Generate', desc: '5 platform-tuned drafts', color: 'from-fuchsia-500 to-pink-500' },
  { icon: Trophy, label: 'Score', desc: 'Rank engagement & clarity', color: 'from-pink-500 to-rose-500' },
  { icon: FileCheck, label: 'Ship', desc: 'Export the winning pack', color: 'from-rose-500 to-orange-500' },
]

export function Workflow() {
  return (
    <section id="workflow" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">
            <span className="h-px w-8 bg-blue-400/60" />
            Workflow
            <span className="h-px w-8 bg-blue-400/60" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            <span className="text-gradient">Five steps.</span> Twelve seconds.
          </h2>
          <p className="text-muted-foreground">Watch your repo turn into a full content pack.</p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex-1 flex items-center gap-4"
            >
              <div className="flex-1 glass border border-white/10 rounded-2xl p-6 hover:border-white/20 transition relative overflow-hidden group">
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${s.color} opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition`} />
                <div className="relative">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${s.color} mb-4 shadow-lg`}>
                    <s.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-xs text-muted-foreground font-mono mb-1">STEP {i + 1}</div>
                  <h3 className="font-semibold text-lg mb-1">{s.label}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden lg:block h-5 w-5 text-muted-foreground/40 shrink-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
