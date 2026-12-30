import ContactForm from "@/components/contact-form"
import { email, links, newTab } from "@/lib/links"

const ways = [
  { label: email, href: links.email, icon: <path d="M3 5h18v14H3zM3 6l9 7 9-7" /> },
  {
    label: "linkedin.com/in/william-dorry",
    href: links.linkedin,
    external: true,
    icon: <path d="M4 9.5V20M4 4.5v.01M10 20V9.5M10 14.5c0-3 2-5 5-5s5 2 5 5V20" />,
  },
  {
    label: "github.com/ProductionByWilly",
    href: links.github,
    external: true,
    icon: <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" />,
  },
  {
    label: "Resume (PDF)",
    href: links.resume,
    external: true,
    icon: <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6" />,
  },
]

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const

export default function Contact() {
  return (
    <section id="contact" className="bg-sky py-14 sm:py-22">
      <div className="mx-auto max-w-[72.5rem] px-5 sm:px-10">
        <h2 className="text-4xl font-bold leading-tight tracking-[-0.035em] sm:text-5xl">Contact</h2>
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-12 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-14">
          <div>
            <p>Have a role in mind, or a question about my projects? I&apos;d like to hear from you.</p>
            <ul className="mt-7 divide-y divide-line border-y border-line">
              {ways.map(({ label, href, external, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? newTab : {})}
                    className="group flex min-h-14 items-center gap-3 text-[0.95rem] font-semibold text-blue sm:text-base underline-offset-4 hover:text-blue-dark hover:underline"
                  >
                    <svg width="20" height="20" {...stroke} className="shrink-0 text-soft">
                      {icon}
                    </svg>
                    <span className="min-w-0 break-words">{label}</span>
                    {external && (
                      <svg width="16" height="16" {...stroke} className="ml-auto shrink-0 text-soft">
                        <path d="M7 17L17 7M8 7h9v9" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm canSend={Boolean(process.env.RESEND_API_KEY)} />
        </div>
      </div>
    </section>
  )
}
