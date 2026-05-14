'use client'

import { useState, useEffect, useRef } from 'react'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { InputSection } from '@/components/dashboard/input-section'
import { Pipeline } from '@/components/dashboard/pipeline'
import { ContentTabs } from '@/components/dashboard/content-tabs'
import { Scoring } from '@/components/dashboard/scoring'
import { ModelComparison } from '@/components/dashboard/model-comparison'
import { FinalOutput } from '@/components/dashboard/final-output'
import { pipelineStages } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Bell, Search, Sparkles } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import { Skeleton } from '@/components/ui/skeleton'

function EmptyState({ onGenerate }) {
  return (
    <div className="glass border border-white/10 rounded-2xl p-12 text-center relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="relative">
        <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30 mb-4 animate-pulse-glow">
          <Sparkles className="h-6 w-6 text-violet-300" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Ready when you are</h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
          Drop in a GitHub repo above and click <span className="text-violet-300 font-medium">Generate Content Pack</span> to see the AI pipeline in action.
        </p>
      </div>
    </div>
  )
}

function LoadingSkeletons() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full bg-white/5" />
      <Skeleton className="h-64 w-full bg-white/5" />
      <Skeleton className="h-40 w-full bg-white/5" />
    </div>
  )
}

export default function DashboardPage() {
  const [currentStage, setCurrentStage] = useState(-1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [hasResults, setHasResults] = useState(false)
  const timeoutsRef = useRef([])

  useEffect(() => () => timeoutsRef.current.forEach(clearTimeout), [])

  const handleGenerate = ({ repoUrl }) => {
    if (!repoUrl) {
      toast.error('Add a GitHub URL or changelog first')
      return
    }
    setIsGenerating(true)
    setHasResults(false)
    setCurrentStage(0)
    toast.info('Pipeline started', { description: `Analyzing ${repoUrl.replace('https://github.com/', '')}` })

    timeoutsRef.current = []
    let acc = 0
    pipelineStages.forEach((stage, i) => {
      acc += stage.duration
      const t = setTimeout(() => {
        if (i < pipelineStages.length - 1) {
          setCurrentStage(i + 1)
        } else {
          setCurrentStage(pipelineStages.length)
          setIsGenerating(false)
          setHasResults(true)
          toast.success('Content pack ready', { description: '5 platforms · 3 models compared' })
        }
      }, acc)
      timeoutsRef.current.push(t)
    })
  }

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <div className="flex">
        <DashboardSidebar />
        <main className="flex-1 min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-30 glass-strong border-b border-white/10">
            <div className="flex items-center justify-between gap-4 px-4 md:px-8 h-16">
              <div>
                <h1 className="text-base md:text-lg font-bold tracking-tight">Content Generator</h1>
                <p className="hidden md:block text-xs text-muted-foreground">Turn your latest release into 5 platform-ready posts</p>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="relative hidden md:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search generations..." className="pl-9 w-64 h-9 glass border-white/10" />
                </div>
                <Button size="icon" variant="ghost" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-violet-400" />
                </Button>
              </div>
            </div>
          </header>

          <div className="p-4 md:p-8 space-y-6 max-w-6xl mx-auto">
            <InputSection onGenerate={handleGenerate} isGenerating={isGenerating} />

            <Pipeline currentStage={currentStage} isGenerating={isGenerating || hasResults} />

            <AnimatePresence mode="wait">
              {!isGenerating && !hasResults && (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <EmptyState />
                </motion.div>
              )}
              {isGenerating && !hasResults && (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <LoadingSkeletons />
                </motion.div>
              )}
              {hasResults && (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                  <ContentTabs />
                  <div className="grid lg:grid-cols-1 gap-6">
                    <Scoring />
                  </div>
                  <ModelComparison />
                  <FinalOutput />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
