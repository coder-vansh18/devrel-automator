'use client'

import { motion } from 'framer-motion'
import { stats } from '@/lib/mock-data'

export function Stats() {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="glass-strong rounded-2xl border border-white/15 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-transparent to-blue-600/10" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-extrabold text-gradient tracking-tight">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-2">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
