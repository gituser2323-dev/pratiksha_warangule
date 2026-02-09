"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const links = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Email", href: "mailto:hello@example.com" },
]

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative px-6 py-56 lg:px-20 overflow-hidden"
    >
      {/* Subtle Glow */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute left-1/2 top-[-30%] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-primary/6 blur-[260px]" />
      </div>

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-40 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            09 · Contact
          </span>

          <h2 className="mt-10 text-7xl font-semibold tracking-tight text-foreground leading-[1.05]">
            Let’s build
            <br />
            <span className="text-primary">something sharp.</span>
          </h2>

          <p className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto">
            Open to ambitious projects, high-impact systems,
            and meaningful collaborations.
          </p>
        </div>

        {/* Smart Link Interface */}
        <div className="mx-auto max-w-3xl divide-y divide-border/40 border-t border-border/40">

          {links.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              className="group relative flex items-center justify-between py-8 transition-all duration-300"
            >
              {/* Left Command Style */}
              <div className="flex items-center gap-4">
                <span className="font-mono text-primary/70">$</span>

                <span className="text-2xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                  {link.label}
                </span>
              </div>

              {/* Right Arrow */}
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1" />

              {/* Animated Underline Sweep */}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.a>
          ))}

        </div>

        {/* Final Statement */}
        <div className="mt-32 text-center">
          <p className="text-lg text-muted-foreground">
            Thoughtfully engineered. Strategically executed.
          </p>
        </div>

      </div>
    </section>
  )
}
