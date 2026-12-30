function Projects() {
  const projects: {
    title: string
    points: string[]
    tags: string[]
    link?: string
    image?: { src: string; alt: string; width: number; height: number; caption: string }
  }[] = [
    {
      title: "Academic Insights Dashboard (capstone)",
      image: {
        src: "/images/projects/academic-insights-dashboard.png",
        alt: "Dashboard showing one student's momentum gauge, gateway course status, progress charts and contact details",
        width: 1304,
        height: 754,
        caption: "One student's progress on a single screen. All data shown is made up.",
      },
      points: [
        "Problem: advisors had to check several systems to see whether a student was falling behind.",
        "Solution: I coded parts of our team's proof of concept, which imports and validates student records and shows each student's progress on one screen.",
        "AI workflow: we used Claude for research and Cursor for coding, and the team reviewed and validated all output.",
        "Key decision: we kept everything in the browser, so it works offline with no server or hosting costs.",
        "Result: we demoed it to a nontechnical sponsor, built in their feedback, and got the final version approved.",
      ],
      tags: ["JavaScript", "IndexedDB", "Claude", "Cursor"],
    },
    {
      title: "CSU Sports Metrics (team project)",
      points: [
        "Made 85 of the team's 139 commits on a database-backed desktop application for college sports statistics.",
        "Built sign-in with hashed passwords and user roles, plus the fan dashboard and the SQL queries behind it.",
      ],
      tags: ["Java Swing", "MySQL", "JDBC", "BCrypt", "Cursor"],
    },
    {
      title: "AI Task Manager",
      points: [
        "Connected an LLM to a task app so plain-language requests can add, edit, delete, or break down tasks.",
        "Required fixed JSON replies, then checked categories, priorities, and task matches before applying changes.",
      ],
      tags: ["Next.js", "React", "TypeScript", "DeepSeek API", "Cursor"],
    },
    {
      title: "Multiplayer RPG",
      points: ["Designed a client-server game protocol with 10 message types, covering login, combat, and file transfer."],
      tags: ["Python", "UDP Sockets", "JSON"],
    },
  ]

  return (
    <section id="projects" className="text-white py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Title slides down when scrolled into view */}
        <h2 className="text-4xl lg:text-5xl font-extralight text-center mb-16 text-white scroll-animate-down">Projects</h2>

        <div className="max-w-3xl mx-auto space-y-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 scroll-animate-right transition-colors duration-200 hover:border-white/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-3xl font-semibold mb-4 text-white">{project.title}</h3>
              {project.image && (
                <figure className="mb-6">
                  <a href={project.image.src} target="_blank" rel="noopener noreferrer" className="block">
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                      className="w-full h-auto rounded-xl bg-white"
                    />
                  </a>
                  <figcaption className="mt-3 text-sm text-gray-400">{project.image.caption}</figcaption>
                </figure>
              )}
              <ul className="text-lg text-gray-300 leading-relaxed mb-6 list-disc pl-5 space-y-2">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-4 py-2 text-emerald-400 bg-white/5 rounded-full text-sm border border-white/10 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Add link: "https://..." to a project above and its button appears */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block bg-white hover:bg-gray-100 text-black px-8 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  View Project
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
