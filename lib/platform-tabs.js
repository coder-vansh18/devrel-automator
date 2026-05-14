import { Hash, Building2, FileText, MessageSquare, Mail } from 'lucide-react'

/**
 * Tab metadata for generated content. `key` values must match keys on `mockContent` in `./mock-data`.
 * @typedef {{ key: string, label: string, icon: import('lucide-react').LucideIcon, color: string, headerGradient: string, tabSurfaceClassName: string }} PlatformTabMeta
 */

/** @type {readonly PlatformTabMeta[]} */
export const platformTabs = [
  {
    key: 'twitter',
    label: 'X / Twitter',
    icon: Hash,
    color: 'text-sky-400',
    headerGradient: 'from-sky-500/20 to-blue-500/20',
    tabSurfaceClassName:
      'glass border border-white/10 h-auto py-3 px-3 flex-col gap-1.5 rounded-xl',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: Building2,
    color: 'text-blue-400',
    headerGradient: 'from-blue-500/20 to-indigo-500/20',
    tabSurfaceClassName:
      'glass border border-white/10 h-auto py-3 px-3 flex-col gap-1.5 rounded-xl',
  },
  {
    key: 'devto',
    label: 'Dev.to',
    icon: FileText,
    color: 'text-emerald-400',
    headerGradient: 'from-emerald-500/20 to-teal-500/20',
    tabSurfaceClassName:
      'glass border border-white/10 h-auto py-3 px-3 flex-col gap-1.5 rounded-xl',
  },
  {
    key: 'reddit',
    label: 'Reddit',
    icon: MessageSquare,
    color: 'text-orange-400',
    headerGradient: 'from-orange-500/20 to-red-500/20',
    tabSurfaceClassName:
      'glass border border-white/10 h-auto py-3 px-3 flex-col gap-1.5 rounded-xl',
  },
  {
    key: 'substack',
    label: 'Substack',
    icon: Mail,
    color: 'text-amber-400',
    headerGradient: 'from-amber-500/20 to-yellow-500/20',
    tabSurfaceClassName:
      'glass border border-white/10 h-auto py-3 px-3 flex-col gap-1.5 rounded-xl',
  },
]
