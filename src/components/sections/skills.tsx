function Skills() {
  const skillGroups = [
    { title: "AI", items: ["Claude", "Cursor", "DeepSeek API", "Prompt Engineering", "LLM Output Evaluation"] },
    {
      title: "Data & Integration",
      items: ["SQL", "MySQL", "JDBC", "Relational Schema Design", "CSV Validation", "JSON", "API Integration"],
    },
    {
      title: "Languages & Frameworks",
      items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "React", "Next.js", "HTML/CSS"],
    },
    { title: "Tools & Methods", items: ["Git", "GitHub Actions", "Figma", "Systems Analysis", "UML", "SDLC"] },
  ]

  return (
    <section id="skills" className="text-white py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Title slides down when scrolled into view */}
        <h2 className="text-4xl lg:text-5xl font-extralight text-center mb-16 text-white scroll-animate-down">
          Technical Skills
        </h2>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-24">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 scroll-animate-right transition-colors duration-200 hover:border-white/20"
            >
              <h3 className="text-lg font-semibold mb-4 text-white">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="px-3 py-1.5 text-emerald-400 bg-white/5 rounded-full text-sm border border-white/10">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Experience title slides down when scrolled into view */}
        <div id="experience" className="scroll-mt-24">
          <h2 className="text-4xl lg:text-5xl font-extralight text-center mb-16 text-white scroll-animate-down">
            Experience
          </h2>
        </div>

        {/* Experience content slides from right */}
        <div className="max-w-4xl mx-auto scroll-animate-right">
          <div className="border-l border-white/10 pl-8 ml-4">
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-emerald-500 rounded-full -ml-10 mr-6"></div>
                <span className="text-gray-400">January 2026 – Present</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-white/10">
                  <img src="/images/logos/handshake-ai.jpg" alt="Handshake logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-1 text-white">AI Evaluation Specialist</h3>
                  <div className="italic text-gray-400 mb-2">
                    <a
                      href="https://joinhandshake.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic text-white hover:text-emerald-400 underline underline-offset-2 transition-colors duration-200"
                    >
                      Handshake ↗
                    </a>{" "}
                    &nbsp;|&nbsp; Remote
                  </div>
                  <ul className="text-gray-300 leading-relaxed list-disc pl-5 space-y-2">
                    <li>Completed 8,763 AI training tasks, including scoring output for correctness, safety, and instruction-following</li>
                    <li>Write and refine prompts, compare the results, and give structured feedback on where and why a model failed</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-emerald-400 rounded-full -ml-10 mr-6"></div>
                <span className="text-gray-400">June 2022 – December 2024</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-white/10">
                  <img src="/images/logos/home-depot.jpg" alt="The Home Depot logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-1 text-white">Sales Associate</h3>
                  <div className="italic text-gray-400 mb-2">
                    <a
                      href="https://www.homedepot.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic text-white hover:text-emerald-400 underline underline-offset-2 transition-colors duration-200"
                    >
                      The Home Depot ↗
                    </a>{" "}
                    &nbsp;|&nbsp; Oceanside, CA
                  </div>
                  <ul className="text-gray-300 leading-relaxed list-disc pl-5 space-y-2">
                    <li>Coordinated large orders, special deliveries, and restocking with team members and department leads</li>
                    <li>Advised an average of 20+ customers per shift, asking about their needs and recommending flooring that fit</li>
                    <li>Turned customer needs into accurate flooring estimates and custom orders in Home Depot&apos;s ordering system</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
