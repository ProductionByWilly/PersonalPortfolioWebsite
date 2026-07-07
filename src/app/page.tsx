import Hero from "@/components/sections/hero"
import Skills from "@/components/sections/skills"
import Projects from "@/components/sections/projects"
import Contact from "@/components/sections/contact"
import { ScrollAnimations } from "@/components/scroll-animations"

export default function Page() {
  return (
    <main className="min-h-screen">
      <ScrollAnimations />
      <Hero />
      <div className="border-t border-white/10 max-w-screen-xl mx-auto" />
      <Skills />
      <div className="border-t border-white/10 max-w-screen-xl mx-auto" />
      <Projects />
      <div className="border-t border-white/10 max-w-screen-xl mx-auto" />
      <Contact />
    </main>
  )
}
