import { email, links, newTab } from "@/lib/links"

const others = [
  ["LinkedIn", links.linkedin],
  ["GitHub", links.github],
  ["Resume", links.resume],
]

export default function Contact() {
  return (
    <footer id="contact" className="on-dark bg-ink py-14 text-white sm:py-20">
      <div className="mx-auto max-w-[72.5rem] px-5 sm:px-10">
        <h2 className="text-lg font-semibold sm:text-xl">Email me</h2>
        <a
          href={links.email}
          className="mt-1 inline-flex min-h-11 items-center text-[clamp(1.4rem,5.2vw,3rem)] font-bold leading-tight tracking-[-0.03em] decoration-2 underline-offset-8 hover:underline"
        >
          {email}
        </a>
        <ul className="-mx-2 mt-5 flex flex-wrap gap-x-4">
          {others.map(([label, href]) => (
            <li key={label}>
              <a
                href={href}
                {...newTab}
                className="flex min-h-11 items-center px-2 font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-base text-white/75">San Diego, CA. © 2026 William Dorry</p>
      </div>
    </footer>
  )
}
