import { links, newTab } from "@/lib/links"

const base =
  "flex min-h-12 flex-1 items-center justify-center rounded-lg border px-3 text-base font-semibold transition-colors duration-150 sm:min-h-14 sm:flex-none sm:px-7 sm:text-lg"
const outline = `${base} border-edge bg-white hover:border-blue hover:text-blue`

export default function ContactButtons() {
  return (
    <>
      <a href={links.resume} {...newTab} className={`${base} border-blue bg-blue text-white hover:bg-blue-dark`}>
        Resume
      </a>
      <a href={links.email} className={outline}>
        Email
      </a>
      <a href={links.linkedin} {...newTab} className={outline}>
        LinkedIn
      </a>
    </>
  )
}
