import { email, links, newTab } from "@/lib/links"

const button =
  "flex min-h-11 items-center justify-center gap-2 rounded-[5px] border px-4 text-base font-semibold transition-colors duration-150"

const others = [
  {
    label: "LinkedIn",
    href: links.linkedin,
    icon: <path d="M4 9.5V20M4 4.5v.01M10 20V9.5M10 14.5c0-3 2-5 5-5s5 2 5 5V20" />,
  },
  { label: "GitHub", href: links.github, icon: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /> },
  {
    label: "Resume",
    href: links.resume,
    icon: <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6" />,
  },
]

/** Styled after the top bar of the Academic Insights Dashboard. */
export default function Contact() {
  return (
    <footer id="contact" className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-[72.5rem] px-5 py-7 sm:px-10 sm:py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <h2 className="text-[1.375rem] font-bold leading-tight">Contact me</h2>
          <div className="flex grow flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-between">
            <a href={links.email} className={`${button} border-blue bg-blue hover:border-white`}>
              {email}
            </a>
            <ul className="grid grid-cols-3 gap-2 sm:flex">
              {others.map(({ label, href, icon }) => (
                <li key={label}>
                  <a href={href} {...newTab} className={`${button} border-white/55 max-sm:px-1 hover:border-white hover:bg-white/10`}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="max-[360px]:hidden"
                    >
                      {icon}
                    </svg>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-base text-white/75">San Diego, CA. © 2026 William Dorry</p>
      </div>
    </footer>
  )
}
