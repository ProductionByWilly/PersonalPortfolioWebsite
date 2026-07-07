"use client"

import { useEffect } from "react"

export function ScrollAnimations() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0,
      rootMargin: "0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement

        if (entry.isIntersecting) {
          // Element is coming into view - trigger animation
          if (element.classList.contains("scroll-animate-down")) {
            element.classList.add("animate")
          }
          if (element.classList.contains("scroll-animate-left")) {
            element.classList.add("animate")
          }
          if (element.classList.contains("scroll-animate-right")) {
            element.classList.add("animate")
          }
        } else {
          // Element is going out of view - reset animation
          if (element.classList.contains("scroll-animate-down")) {
            element.classList.remove("animate")
          }
          if (element.classList.contains("scroll-animate-left")) {
            element.classList.remove("animate")
          }
          if (element.classList.contains("scroll-animate-right")) {
            element.classList.remove("animate")
          }
        }
      })
    }, observerOptions)

    // Function to check and animate visible elements immediately
    const checkVisibleElements = () => {
      const elementsToAnimate = document.querySelectorAll(
        ".scroll-animate-down, .scroll-animate-left, .scroll-animate-right",
      )

      elementsToAnimate.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const isVisible = rect.top < window.innerHeight - 100 && rect.bottom > 100

        if (isVisible && !el.classList.contains("animate")) {
          el.classList.add("animate")
        } else if (!isVisible && el.classList.contains("animate")) {
          el.classList.remove("animate")
        }
      })
    }

    // Call immediately for elements already in view
    checkVisibleElements()
    // Also check after a short delay (in case of late rendering)
    setTimeout(checkVisibleElements, 100)

    // Observe all elements with scroll animation classes
    const elementsToAnimate = document.querySelectorAll(
      ".scroll-animate-down, .scroll-animate-left, .scroll-animate-right",
    )
    elementsToAnimate.forEach((el) => observer.observe(el))

    // Also check on scroll, resize, and load for immediate feedback
    window.addEventListener("scroll", checkVisibleElements)
    window.addEventListener("resize", checkVisibleElements)
    window.addEventListener("load", checkVisibleElements)

    return () => {
      elementsToAnimate.forEach((el) => observer.unobserve(el))
      window.removeEventListener("scroll", checkVisibleElements)
      window.removeEventListener("resize", checkVisibleElements)
      window.removeEventListener("load", checkVisibleElements)
    }
  }, [])

  return null
}
