'use client'

import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Trophy, Zap, Heart, ShieldCheck } from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import { useEffect, useState } from 'react'

function AnimatedScore({ value, color }) {
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    let rafId = 0
    const start = performance.now()
    const dur = 1200
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * value))
      if (p < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [value])
  return <span style={{ color }}>{display}</span>
}

function ScoreRing({ value, label, color, icon: Icon }) {
  const radius = 44
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} stroke="currentColor" strokeWidth="7" fill="none" className="text-white/5" />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            stroke={color}
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Icon className="h-4 w-4 mb-0.5" style={{ color }} />
          <div className="text-2xl font-bold tabular-nums"><AnimatedScore value={value} color={color} /></div>
        </div>
      </div>
      <div className="text-sm font-medium mt-2">{label}</div>
    </div>
  )
}

export function Scoring() {
  const radarData = [
    { metric: 'Hook', A: 92 },
    { metric: 'Clarity', A: 88 },
    { metric: 'Authenticity', A: 91 },
    { metric: 'Length', A: 85 },
    { metric: 'CTA', A: 89 },
    { metric: 'Tone', A: 94 },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="glass border-white/10 p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-6 relative">
          <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30">
            <Trophy className="h-4 w-4 text-emerald-300" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">AI Scoring Engine</h2>
            <p className="text-xs text-muted-foreground">How the best output ranks across our quality dimensions</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="flex justify-around">
            <ScoreRing value={94} label="Engagement" color="#a78bfa" icon={Zap} />
            <ScoreRing value={92} label="Clarity" color="#60a5fa" icon={Heart} />
            <ScoreRing value={88} label="Authenticity" color="#34d399" icon={ShieldCheck} />
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="75%">
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="A" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.3} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
