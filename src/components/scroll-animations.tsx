"use client"

import { useEffect } from "react"

const SELECTOR = ".scroll-animate-down, .scroll-animate-left, .scroll-animate-right"

/**
 * Content is visible by default. This only hides sections that start below the
 * screen, then reveals each one a single time as it scrolls into view.
 */
export function ScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const waiting = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    )

    const reveal = (el: Element) => {
      el.classList.remove("is-waiting")
      observer.unobserve(el)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        // Also reveal anything already scrolled past, such as after a menu jump
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) reveal(entry.target)
      })
    })

    waiting.forEach((el) => {
      el.classList.add("is-waiting")
      observer.observe(el)
    })

    // Keyboard users should never land on something hidden
    const onFocus = (event: FocusEvent) => {
      const hidden = (event.target as Element).closest(".is-waiting")
      if (hidden) reveal(hidden)
    }
    document.addEventListener("focusin", onFocus)

    return () => {
      observer.disconnect()
      waiting.forEach((el) => el.classList.remove("is-waiting"))
      document.removeEventListener("focusin", onFocus)
    }
  }, [])

  return null
}
