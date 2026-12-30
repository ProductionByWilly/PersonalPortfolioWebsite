"use client"

import { useEffect, useState } from "react"
import ContactButtons from "@/components/contact-buttons"

/** On phones, keeps the main buttons in reach between the intro and the contact section. */
export default function ContactBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const visible = new Set<Element>()
    const buttons = document.getElementById("hero-buttons")
    const contact = document.getElementById("contact")
    if (!buttons || !contact) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setShown(visible.size === 0)
    })
    observer.observe(buttons)
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      data-shown={shown}
      className="contact-bar fixed inset-x-0 bottom-0 z-10 flex gap-2 border-t border-line bg-white px-5 pt-2.5 sm:hidden"
    >
      <ContactButtons />
    </div>
  )
}
