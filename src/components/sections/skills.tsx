"use client"

function Skills() {
  const skills = [
    { name: "Java", icon: "🌐", logo: "/images/skills/java-logo.svg" },
    { name: "C++", icon: "⚡", logo: "/images/skills/logo-c++.svg" },
    { name: "SQL", icon: "⚛️", logo: "/images/skills/sql-logo.svg" },
    { name: "Figma", icon: "🎨", logo: "/images/skills/figma-logo.svg" },
    { name: "Git/GitHub", icon: "🐙", logo: "/images/skills/github-logo.svg" },
  ]

  return (
    <section className="text-white py-24">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-8">
        {/* Title slides down when scrolled into view */}
        <h2 className="text-4xl lg:text-5xl font-extralight text-center mb-16 text-white scroll-animate-down">
          Technical Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-24">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="w-36 h-36 bg-white/[0.03] border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 hover:border-white/20 scroll-animate-right transition-colors duration-200"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {skill.logo ? (
                <img src={skill.logo} alt={skill.name + " logo"} className="w-12 h-12 mb-4" />
              ) : (
                <div className="text-4xl mb-4">{skill.icon}</div>
              )}
              <h3 className="text-sm font-medium text-gray-300">{skill.name}</h3>
            </div>
          ))}
        </div>

        {/* Experience title slides down when scrolled into view */}
        <h2 className="text-4xl lg:text-5xl font-extralight text-center mb-16 text-white scroll-animate-down">
          Experience
        </h2>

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
                  <h3 className="text-2xl font-semibold mb-1 text-white">AI Training Contractor</h3>
                  <div className="italic text-gray-400 mb-2">
                    <a
                      href="https://joinhandshake.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="not-italic text-white hover:text-emerald-400 underline underline-offset-2 transition-colors duration-200"
                    >
                      Handshake ↗
                    </a>{" "}
                    (Project Hedgehog, Project Hydra) &nbsp;|&nbsp; Remote
                  </div>
                  <ul className="text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                    <li>Performed data labeling and annotation to build high-quality training datasets for model fine-tuning</li>
                    <li>Engineered and refined prompts to guide model behavior and improve output quality</li>
                    <li>Conducted iterative model evaluation cycles, providing structured feedback on correctness, safety, and alignment</li>
                    <li>Collaborated remotely on a fast-paced AI research workflow supporting training and evaluation pipelines</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mb-12">
              <div className="flex items-center mb-4">
                <div className="w-4 h-4 bg-emerald-400 rounded-full -ml-10 mr-6"></div>
                <span className="text-gray-400">Jun 2022 - Dec 2024</span>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden border border-white/10">
                  <img src="/images/logos/home-depot.jpg" alt="The Home Depot logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-1 text-white">
                    <a
                      href="https://www.homedepot.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-emerald-400 underline underline-offset-2 transition-colors duration-200"
                    >
                      The Home Depot ↗
                    </a>
                  </h3>
                  <div className="italic text-gray-400 mb-2">Sales Associate &nbsp;|&nbsp; Oceanside, CA</div>
                  <ul className="text-gray-300 leading-relaxed list-disc list-inside space-y-2">
                    <li>Provided technical product consultation and generated custom order estimates</li>
                    <li>Coordinated large orders and logistics while maintaining high customer satisfaction</li>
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
