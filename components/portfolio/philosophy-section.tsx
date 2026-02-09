"use client"

import { motion } from "framer-motion"
import { useRef } from "react"

const principles = [
  {
    number: "01",
    title: "Clarity Over Complexity",
    highlight: "Simplicity is power.",
    description:
      "Software should communicate intent before it demonstrates capability. Clean architecture reduces cognitive load and keeps systems understandable.",
  },
  {
    number: "02",
    title: "Build to Last",
    highlight: "Think beyond the first version.",
    description:
      "Systems should be designed with evolution in mind. Scalable patterns and maintainable abstractions ensure longevity.",
  },
  {
    number: "03",
    title: "Automate the Mundane",
    highlight: "Human creativity > repetition.",
    description:
      "Automation eliminates friction. Focus engineering effort on strategic thinking instead of repetitive tasks.",
  },
]

export default function PhilosophySection() {
  const handleTilt = (e: any, element: HTMLElement) => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 25
    const rotateY = (centerX - x) / 25

    element.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `
  }

  const resetTilt = (element: HTMLElement) => {
    element.style.transform =
      "perspective(1200px) rotateX(0deg) rotateY(0deg) scale(1)"
  }

  return (
    <section className="relative px-6 py-40 lg:px-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-28">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            06 · Engineering Philosophy
          </span>

          <h2 className="mt-8 text-5xl font-semibold tracking-tight text-foreground">
            Principles That Shape My Work
          </h2>
        </div>

        <div className="space-y-20">

          {principles.map((principle, index) => (
            <motion.div
              key={principle.number}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-12 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-all duration-500"
            >
              {/* Bottom-to-Top White Sweep */}
              <div className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-white/20 via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100" />

              {/* Border Glow */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Content */}
              <div className="relative z-10">
                <span className="font-mono text-sm text-primary/60">
                  {principle.number}
                </span>

                <h3 className="mt-4 text-2xl font-semibold text-foreground">
                  {principle.title}
                </h3>

                <p className="mt-4 text-lg font-medium text-primary">
                  {principle.highlight}
                </p>

                <p className="mt-6 text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}
