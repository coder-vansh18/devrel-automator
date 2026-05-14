'use client'

import { Sparkles, MessageCircle, BadgeCheck, Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-violet-500 to-blue-500 p-2 rounded-lg">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-lg">DevRel<span className="text-gradient">.AI</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              Automate DevRel content creation from any GitHub repository. Built for fast-moving open source teams.
            </p>
            <div className="flex gap-3 mt-6">
              {[MessageCircle, BadgeCheck, Globe].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:bg-white/10 transition">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { title: 'Resources', links: ['Documentation', 'API Reference', 'Blog', 'Examples'] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2025 DevRel.AI · Built with ❤️ for developer relations teams.</p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
