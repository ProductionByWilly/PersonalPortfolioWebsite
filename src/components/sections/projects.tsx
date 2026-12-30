import Image from "next/image"
import { newTab } from "@/lib/links"

const dashboard = "/images/projects/academic-insights-dashboard.png"

const others = [
  {
    title: "CSU Sports Metrics",
    tools: "Team project, 2025. Java Swing, MySQL, JDBC, BCrypt, Claude",
    summary:
      "A database-backed desktop app for college sports statistics. I made 85 of the team's 139 commits.",
    how: [
      "I built sign-in with hashed passwords and user roles, plus the fan dashboard and the SQL queries behind it.",
      "I wrote the code by hand and used Claude for pointers. The class didn't allow AI to do the coding.",
    ],
  },
  {
    title: "AI Task Manager",
    tools: "Side project, 2025. Next.js, React, TypeScript, DeepSeek API, Cursor",
    summary: "Ask in plain language to add, edit, delete, or break down tasks.",
    how: [
      "I connected the app to an LLM and required fixed JSON replies.",
      "The app checks categories, priorities, and task matches before it applies a change.",
      "I used Cursor to build it.",
    ],
  },
  {
    title: "Multiplayer RPG",
    tools: "Python, UDP Sockets, JSON",
    summary:
      "A client-server game protocol I designed with 10 message types, covering login, combat, and file transfer.",
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="bg-sky py-14 sm:py-22">
        <div className="mx-auto max-w-[72.5rem] px-5 sm:px-10">
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl">Projects</h2>
          <article>
            <figure className="mt-7 sm:mt-9">
              <a href={dashboard} {...newTab} className="block" aria-label="Open the full dashboard screenshot">
                <Image
                  src={dashboard}
                  alt="Dashboard showing one student's momentum gauge, gateway course status, progress charts and contact details"
                  width={1304}
                  height={754}
                  sizes="(min-width: 1160px) 1080px, (min-width: 640px) 100vw, 520px"
                  className="h-75 w-full rounded-[10px] border border-line bg-white object-cover object-left-top sm:h-auto"
                />
              </a>
              <figcaption className="mt-3 text-base text-soft">All student data shown is made up.</figcaption>
            </figure>
            <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-14">
              <div>
                <h3 className="text-[1.8rem] font-bold leading-[1.15] tracking-[-0.025em] sm:text-4xl">
                  Academic Insights Dashboard
                </h3>
                <p className="mt-4">
                  Advisors had to check several systems to see whether a student was falling behind. For our capstone, my team
                  put each student&apos;s progress on one screen, and the sponsor approved the final version.
                </p>
                <p className="mt-3 text-base text-soft">Capstone, 2026. JavaScript, IndexedDB, Claude, Cursor</p>
              </div>
              <div>
                <h4 className="text-xl font-bold">How we built it</h4>
                <ul className="mt-3 list-disc space-y-3 pl-5 marker:text-blue">
                  <li>I coded parts of the proof of concept, which imports and validates student records.</li>
                  <li>We kept everything in the browser, so it works offline with no server or hosting costs.</li>
                  <li>We used Claude for research and Cursor for coding, and the team reviewed and validated all output.</li>
                  <li>We demoed it to a nontechnical sponsor and built in their feedback.</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>

      <div className="mx-auto max-w-[72.5rem] divide-y divide-line px-5 pt-5 sm:px-10 sm:pt-8">
        {others.map((project) => (
          <article key={project.title} className="grid gap-3 py-8 md:grid-cols-[22rem_1fr] md:gap-14">
            <div>
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[1.7rem]">{project.title}</h3>
              <p className="mt-2 text-base text-soft">{project.tools}</p>
            </div>
            <div>
              <p>{project.summary}</p>
              {project.how && (
                <details className="mt-1">
                  <summary className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-blue hover:text-blue-dark">
                    How I built it
                    <span className="sr-only">: {project.title}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M3 6l5 5 5-5" />
                    </svg>
                  </summary>
                  <ul className="mt-1 list-disc space-y-2 pl-5 marker:text-blue">
                    {project.how.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
