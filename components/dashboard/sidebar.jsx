'use client'

import Link from 'next/link'
import { Sparkles, LayoutDashboard, History, Settings, FileText, BarChart3, BookOpen, Plug, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/providers/theme-toggle'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const navItems = [
  { icon: LayoutDashboard, label: 'Generator', active: true },
  { icon: History, label: 'History' },
  { icon: FileText, label: 'Templates' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: BookOpen, label: 'Knowledge Base' },
  { icon: Plug, label: 'Integrations' },
  { icon: Settings, label: 'Settings' },
]

export function DashboardSidebar() {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 h-screen sticky top-0 flex-col border-r border-white/10 glass">
      <div className="p-5 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-gradient-to-br from-violet-500 to-blue-500 p-2 rounded-lg">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold tracking-tight">DevRel<span className="text-gradient">.AI</span></span>
        </Link>
      </div>

      <div className="p-3">
        <Button className="w-full justify-start gap-2 bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 border-0 text-white shadow-lg shadow-violet-500/20">
          <Plus className="h-4 w-4" /> New Generation
        </Button>
      </div>

      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold px-3 py-2">Workspace</div>
        {navItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              item.active
                ? 'bg-gradient-to-r from-violet-500/20 to-blue-500/10 text-white border border-violet-500/30'
                : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
            }`}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-3">
        <div className="glass rounded-xl p-3 border border-violet-500/20">
          <div className="text-xs font-semibold mb-1">🚀 Upgrade to Pro</div>
          <p className="text-xs text-muted-foreground mb-2">Unlimited generations, all 3 models.</p>
          <Button size="sm" variant="outline" className="w-full glass border-white/15 text-xs h-8">Upgrade</Button>
        </div>
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-blue-500 text-white text-xs">DV</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">Dev Rel</div>
            <div className="text-xs text-muted-foreground truncate">free plan</div>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  )
}
