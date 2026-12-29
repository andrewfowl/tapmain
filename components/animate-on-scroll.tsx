"use client"

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"

interface AnimateOnScrollProps {
  children: ReactNode
  animation?: "fade-in-up" | "fade-in" | "slide-in-left" | "slide-in-right" | "scale-in"
  /** Kept for API compatibility; staggering is disabled so content is never held back. */
  delay?: number
  className?: string
  threshold?: number
  as?: "div" | "li"
}

type RevealState = "static" | "pending" | "revealed"

export function AnimateOnScroll({
  children,
  animation = "fade-in-up",
  className = "",
  threshold = 0,
  as: Tag = "div",
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLElement>(null)
  // Server HTML renders visible, so content on the first screen paints without waiting for hydration.
  const [state, setState] = useState<RevealState>("static")

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const alreadyInView = el.getBoundingClientRect().top < window.innerHeight
    if (alreadyInView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    setState("pending")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("revealed")
          observer.disconnect()
        }
      },
      { threshold, rootMargin: "0px 0px 25% 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const stateClass = state === "pending" ? "opacity-0" : state === "revealed" ? `animate-${animation}` : ""

  return (
    <Tag ref={ref as RefObject<HTMLDivElement & HTMLLIElement>} className={`${className} ${stateClass}`}>
      {children}
    </Tag>
  )
}
