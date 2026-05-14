// "use client";

// import { Navbar } from '@/components/landing/navbar'
// import { Hero } from '@/components/landing/hero'
// import { Features } from '@/components/landing/features'
// import { Stats } from '@/components/landing/stats'
// import { Workflow } from '@/components/landing/workflow'
// import { Footer } from '@/components/landing/footer'

// export default function LandingPage() {
//   return (
//     <main className="min-h-screen bg-gradient-mesh relative overflow-hidden">
//       <Navbar />
//       <Hero />
//       <Stats />
//       <Features />
//       <Workflow />
//       <Footer />
//     </main>
//   )
// }

import { Navbar } from '@/components/landing/navbar'
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { Stats } from '@/components/landing/stats'
import { Workflow } from '@/components/landing/workflow'
import { Footer } from '@/components/landing/footer'

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-mesh relative overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Workflow />
      <Footer />
    </main>
  )
}