import Hero from "@/components/sections/hero"
import Projects from "@/components/sections/projects"
import Experience from "@/components/sections/experience"
import Skills from "@/components/sections/skills"
import Contact from "@/components/sections/contact"
import Footer from "@/components/footer"
import ContactBar from "@/components/contact-bar"

const menu = ["Projects", "Experience", "Skills", "Contact"]

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-20 -translate-y-24 bg-white px-4 py-3 font-semibold focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="mx-auto flex max-w-[72.5rem] items-center justify-between px-5 pt-3 sm:px-10 sm:pt-5">
        <span className="hidden font-bold sm:block">William Dorry</span>
        <nav aria-label="Main" className="-mx-2 flex grow justify-between sm:grow-0 sm:gap-4">
          {menu.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="flex min-h-11 items-center px-2 text-base font-semibold underline-offset-4 max-[360px]:px-1.5 max-[360px]:text-sm hover:text-blue hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ContactBar />
    </>
  )
}
