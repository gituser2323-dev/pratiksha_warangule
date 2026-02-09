"use client"

import { useState, useEffect } from "react"

const navLinks = [
  { label: "Identity", href: "#identity" },
  { label: "Work", href: "#work" },
  { label: "Architecture", href: "#architecture" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div
          className={`mt-6 flex items-center justify-between rounded-2xl px-8 py-4 transition-all duration-500 ${
            scrolled
              ? "bg-background/80 backdrop-blur-xl border border-border/50 shadow-[0_20px_60px_rgba(0,0,0,0.4)]"
              : "bg-transparent border border-transparent"
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            className="font-mono text-xs tracking-[0.25em] text-foreground/80 transition-colors hover:text-primary"
          >
            PRATIKSHA WARANGULE
          </a>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-10 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
                >
                  {link.label}

                  {/* Working underline */}
                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-primary transition-all duration-300 ease-out hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative flex h-6 w-6 flex-col items-end justify-center gap-1.5 md:hidden"
          >
            <span
              className={`block h-px bg-foreground transition-all duration-300 ${
                mobileOpen
                  ? "w-5 translate-y-[3.5px] rotate-45"
                  : "w-5"
              }`}
            />
            <span
              className={`block h-px bg-foreground transition-all duration-300 ${
                mobileOpen
                  ? "w-5 -translate-y-[3.5px] -rotate-45"
                  : "w-3.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-500 md:hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 pb-6">
          <ul className="mt-4 flex flex-col gap-6 rounded-2xl border border-border/50 bg-background/95 p-6 backdrop-blur-lg">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
