"use client"

import { motion } from "framer-motion"

const experiences = [
  {
    period: "Jan 2026 — Present",
    role: "Python & Data Science Intern",
    company: "Cloud Infotech",
    points: [
      "Built Python-based automation scripts for internal data workflows and processing pipelines.",
      "Developed and maintained backend logic with structured API handling across multiple projects.",
      "Worked on real-world dataset analysis to improve reporting accuracy and insight delivery.",
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative px-6 py-40 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Header */}
        <div className="mb-32 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            07 · Experience
          </span>

          <h2 className="mt-8 text-5xl font-semibold tracking-tight text-foreground">
            Professional Experience
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Hands-on experience building structured systems,
            backend logic, and intelligent workflows in real-world environments.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-24">

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              className="grid gap-12 border-t border-border/40 pt-16 lg:grid-cols-12"
            >
              {/* Left Column – Period */}
              <div className="lg:col-span-4">
                <span className="font-mono text-[12px] uppercase tracking-[0.25em] text-muted-foreground">
                  {exp.period}
                </span>
              </div>

              {/* Right Column – Details */}
              <div className="lg:col-span-8">

                <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                  {exp.role}
                </h3>

                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary/80">
                  {exp.company}
                </p>

                <ul className="mt-10 space-y-6">
                  {exp.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-6 text-muted-foreground leading-relaxed"
                    >
                      <span className="absolute left-0 top-3 h-px w-4 bg-primary/50" />
                      {point}
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  )
}
