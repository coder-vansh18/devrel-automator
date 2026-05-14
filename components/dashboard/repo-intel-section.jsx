'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  AlertCircle,
  BookOpen,
  GitCommit,
  Package,
  Sparkles,
  Star,
  Tag,
  ExternalLink,
} from 'lucide-react'

/**
 * @param {object} props
 * @param {'idle' | 'loading' | 'success' | 'error'} props.status
 * @param {string | null} props.errorMessage
 * @param {object | null} props.data
 */
export function RepoIntelSection({ status, errorMessage, data }) {
  const show = status !== 'idle'

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="repo-intel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="space-y-4"
        >
          {status === 'loading' && (
            <Card className="glass border-white/10 p-6 md:p-8 overflow-hidden relative">
              <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />
              <div className="flex items-center gap-3 mb-5 relative">
                <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30">
                  <Sparkles className="h-4 w-4 text-violet-300 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Repository intel</h2>
                  <p className="text-xs text-muted-foreground">Fetching metadata, commits, releases & README from GitHub…</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4 relative">
                <Skeleton className="h-24 w-full bg-white/5 rounded-xl" />
                <Skeleton className="h-24 w-full bg-white/5 rounded-xl" />
                <Skeleton className="h-32 w-full bg-white/5 rounded-xl md:col-span-2" />
              </div>
            </Card>
          )}

          {status === 'error' && errorMessage && (
            <Card className="glass border-red-500/30 p-6 md:p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-red-500/5 pointer-events-none" />
              <div className="flex gap-3 items-start relative">
                <div className="p-2 rounded-lg bg-red-500/15 border border-red-500/30 shrink-0">
                  <AlertCircle className="h-4 w-4 text-red-300" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold text-red-200">Could not load repository</h2>
                  <p className="text-sm text-muted-foreground mt-1">{errorMessage}</p>
                  <p className="text-xs text-muted-foreground/80 mt-3">
                    For private repos or higher rate limits, add a{' '}
                    <span className="font-mono text-violet-300">GITHUB_TOKEN</span> in{' '}
                    <span className="font-mono">.env.local</span>.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {status === 'success' && data && (
            <Card className="glass border-white/10 p-6 md:p-8 overflow-hidden relative">
              <div className="absolute inset-0 grid-pattern opacity-15 pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6 relative">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 border border-violet-500/30 shrink-0">
                    <Package className="h-4 w-4 text-violet-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2 className="text-lg font-semibold truncate">{data.metadata.name}</h2>
                      {data.metadata.archived && (
                        <Badge variant="outline" className="text-[10px] border-amber-500/40 text-amber-300">
                          Archived
                        </Badge>
                      )}
                    </div>
                    <a
                      href={data.metadata.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-violet-300 hover:text-violet-200 font-mono inline-flex items-center gap-1 truncate max-w-full"
                    >
                      {data.fullName}
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                    {data.metadata.description && (
                      <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{data.metadata.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {data.metadata.language && (
                    <Badge variant="outline" className="border-white/15 text-xs">
                      {data.metadata.language}
                    </Badge>
                  )}
                  <Badge variant="outline" className="border-white/15 text-xs gap-1">
                    <Star className="h-3 w-3 text-amber-300" />
                    {formatNumber(data.metadata.stars)}
                  </Badge>
                  <Badge variant="outline" className="border-white/15 text-xs">
                    {formatNumber(data.metadata.forks)} forks
                  </Badge>
                </div>
              </div>

              {data.metadata.topics && data.metadata.topics.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-6 relative">
                  {(data.metadata.topics ?? []).slice(0, 8).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid lg:grid-cols-2 gap-5 relative">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GitCommit className="h-4 w-4 text-emerald-300" />
                    <h3 className="text-sm font-semibold">Latest commits</h3>
                    <span className="text-[10px] text-muted-foreground font-mono">({data.commits.length})</span>
                  </div>
                  <ul className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-hide pr-1">
                    {data.commits.map((c) => (
                      <li key={c.fullSha} className="glass rounded-lg border border-white/10 p-3 text-xs">
                        <div className="font-mono text-emerald-400/90 mb-1">{c.sha}</div>
                        <div className="text-foreground/90 line-clamp-2 leading-snug">{c.message}</div>
                        <div className="text-muted-foreground mt-1.5 flex flex-wrap gap-x-2 gap-y-0.5">
                          <span>{c.authorName}</span>
                          {c.date && <span>{formatDate(c.date)}</span>}
                          {c.url && (
                            <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:underline">
                              View
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-sky-300" />
                    <h3 className="text-sm font-semibold">Releases</h3>
                    <span className="text-[10px] text-muted-foreground font-mono">({data.releases.length})</span>
                  </div>
                  {data.releases.length === 0 ? (
                    <p className="text-xs text-muted-foreground glass rounded-lg border border-white/10 p-4">
                      No published releases in the GitHub Releases tab for this repository.
                    </p>
                  ) : (
                    <ul className="space-y-2 max-h-[220px] overflow-y-auto scrollbar-hide pr-1">
                      {data.releases.map((r) => (
                        <li key={r.id} className="glass rounded-lg border border-white/10 p-3 text-xs">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-semibold text-foreground/95 truncate">{r.name}</span>
                            {r.prerelease && (
                              <Badge variant="outline" className="text-[9px] border-amber-500/40 text-amber-300 shrink-0">
                                Pre
                              </Badge>
                            )}
                          </div>
                          {r.tagName && <div className="font-mono text-sky-300/90 mb-1">{r.tagName}</div>}
                          {r.publishedAt && (
                            <div className="text-muted-foreground mb-1">{formatDate(r.publishedAt)}</div>
                          )}
                          {r.bodyPreview && (
                            <p className="text-muted-foreground leading-relaxed line-clamp-3">{r.bodyPreview}</p>
                          )}
                          {r.url && (
                            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-violet-300 hover:underline inline-block mt-1">
                              Open release
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 relative">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="h-4 w-4 text-fuchsia-300" />
                  <h3 className="text-sm font-semibold">README summary</h3>
                  {data.readme?.filename && (
                    <span className="text-[10px] text-muted-foreground font-mono">({data.readme.filename})</span>
                  )}
                </div>
                {data.readme?.missing || !data.readme?.summary ? (
                  <p className="text-xs text-muted-foreground glass rounded-lg border border-white/10 p-4">
                    No README found or README is empty. Paste a changelog on the left to continue without repo docs.
                  </p>
                ) : (
                  <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{data.readme.summary}</p>
                )}
              </div>
            </Card>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function formatNumber(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))
  } catch {
    return iso
  }
}
