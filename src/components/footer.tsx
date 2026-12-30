import { links, newTab } from "@/lib/links"

const items = [
  { label: "Email", href: links.email },
  { label: "LinkedIn", href: links.linkedin, ...newTab },
  { label: "GitHub", href: links.github, ...newTab },
  { label: "Resume", href: links.resume, ...newTab },
]

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[72.5rem] flex-col gap-2 px-5 py-7 text-base text-soft sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <p>© 2026 William Dorry, San Diego, CA</p>
      <ul className="-mx-2 flex sm:gap-2">
        {items.map(({ label, ...link }) => (
          <li key={label}>
            <a {...link} className="flex min-h-11 items-center px-2 underline-offset-4 hover:text-blue hover:underline">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
