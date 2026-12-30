const history = [
  {
    title: "AI Evaluation Specialist",
    place: "Handshake, remote",
    dates: "January 2026 to present",
    points: [
      "Completed 8,763 AI training tasks, including scoring output for correctness, safety, and instruction-following",
      "Write and refine prompts, compare the results, and give structured feedback on where and why a model failed",
    ],
  },
  {
    title: "Sales Associate",
    place: "The Home Depot, Oceanside, CA",
    dates: "June 2022 to December 2024",
    points: [
      "Coordinated large orders, special deliveries, and restocking with team members and department leads",
      "Advised an average of 20+ customers per shift, asking about their needs and recommending flooring that fit",
      "Turned customer needs into accurate flooring estimates and custom orders in Home Depot's ordering system",
    ],
  },
  {
    title: "B.S. Computer Information Systems",
    place: "California State University, San Marcos",
    dates: "May 2026",
    points: ["Graduated Magna Cum Laude with a 3.8 GPA"],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[72.5rem] px-5 pt-12 sm:px-10 sm:pt-20">
      <h2 className="text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl">Experience and education</h2>
      <div className="mt-4 sm:mt-6">
        {history.map((item) => (
          <article key={item.title} className="grid gap-3 py-6 md:grid-cols-[22rem_1fr] md:gap-14">
            <div>
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[1.7rem]">{item.title}</h3>
              <p className="mt-2 text-base text-soft">
                {item.place}
                <br />
                {item.dates}
              </p>
            </div>
            <ul className="list-disc space-y-2 pl-5 marker:text-blue">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
