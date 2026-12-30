const groups = [
  ["AI", "Claude, Cursor, DeepSeek API, prompt engineering, LLM output evaluation"],
  ["Data and integration", "SQL, MySQL, JDBC, relational schema design, CSV validation, JSON, API integration"],
  ["Languages and frameworks", "Python, Java, JavaScript, TypeScript, C++, React, Next.js, HTML/CSS"],
  ["Tools and methods", "Git, GitHub Actions, Figma, systems analysis, UML, SDLC"],
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[72.5rem] px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-20">
      <h2 className="text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl">Skills</h2>
      <dl className="mt-7 grid gap-x-14 gap-y-7 md:grid-cols-2">
        {groups.map(([name, items]) => (
          <div key={name}>
            <dt className="font-bold">{name}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
