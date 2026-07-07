function Projects() {
  const projects = [
    {
      title: "Academic Insights Dashboard",
      description:
        "Offline-first web app for analyzing academic progress using browser-based storage (IndexedDB and localStorage). Includes a CSV import pipeline with validation and column mapping, a client-side dashboard with filtering, sorting, and risk analysis, and automated CI/CD via GitHub Actions.",
      tags: ["JavaScript", "HTML", "CSS", "IndexedDB", "GitHub Actions"],
      link: "https://github.com/ProductionByWilly",
    },
    {
      title: "Multiplayer RPG — UDP Networking Project",
      description:
        "Client-server multiplayer RPG built on raw UDP socket programming in Python 3. Features a custom JSON datagram protocol with 10 message types (authentication, combat, state sync, avatar transfer), a 5-layer modular architecture, and binary avatar file transfer via base64-encoded UDP payloads.",
      tags: ["Python", "UDP Sockets", "JSON"],
      link: "https://github.com/ProductionByWilly",
    },
    {
      title: "AI-Integrated Task Manager",
      description:
        "Full-stack task manager with AI integration, built on Next.js/React and FastAPI. Integrates the DeepSeek API to automate task creation, editing, and prioritization via structured prompt engineering, with CRUD operations, nested subtasks, and calendar-based scheduling.",
      tags: ["Next.js", "React", "TypeScript", "FastAPI", "DeepSeek API"],
      link: "https://github.com/ProductionByWilly",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A modern, responsive portfolio website built with React and Tailwind CSS. Features a clean design with smooth animations and mobile-first approach.",
      tags: ["React", "Tailwind CSS", "JavaScript"],
    },
  ]

  return (
    <section className="text-white py-24">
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
              <p className="text-lg text-gray-300 leading-relaxed mb-6">{project.description}</p>

              <div className="flex flex-wrap gap-3 mb-8">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-4 py-2 text-emerald-400 bg-white/5 rounded-full text-sm border border-white/10 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white hover:bg-gray-100 text-black px-8 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black"
                >
                  View Project
                </a>
              ) : (
                <button className="bg-white hover:bg-gray-100 text-black px-8 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black">
                  View Project
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
