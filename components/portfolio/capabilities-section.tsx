"use client"

import { motion } from "framer-motion"

const capabilities = [
  {
    number: "A",
    category: "Engineering",
    subtitle: "Frontend & Backend Systems",
    description:
      "Designing and building full-stack systems with modern frameworks and production-level standards. Focused on performance, scalability, and maintainable architecture.",
    skills: [
      "HTML / CSS / JavaScript",
      "React & Next.js",
      "Node.js & Express",
      "Python",
      "SQL & PostgreSQL",
    ],
  },
  {
    number: "B",
    category: "Intelligence",
    subtitle: "AI & Automation",
    description:
      "Integrating intelligent automation and data-driven workflows into digital systems. Combining applied AI with structured engineering to enhance product capability.",
    skills: [
      "Python Automation",
      "Data Analysis & Processing",
      "ML Fundamentals",
      "API Integrations",
      "Workflow Automation",
    ],
  },
  {
    number: "C",
    category: "Systems",
    subtitle: "Architecture & Strategic Thinking",
    description:
      "Architecting scalable solutions with long-term maintainability in mind. Applying systems design principles to build adaptable, performance-oriented platforms.",
    skills: [
      "Clean Architecture",
      "Systems Design",
      "Problem Solving",
      "Performance Optimization",
      "Scalable Patterns",
    ],
  },
]

export default function CapabilitiesSection() {
  return (
    <section className="relative px-6 py-40 lg:px-20" id="identity">
      {/* Soft background depth */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute right-[-10%] top-[15%] h-[700px] w-[700px] rounded-full bg-primary/6 blur-[200px]" />
      </div>

      <div className="mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-32 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            02 · Expertise Framework
          </span>

          <h2 className="mt-8 text-5xl font-semibold tracking-tight text-foreground">
            A Structured Capability Model
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            My approach to software engineering is built around three
            interconnected pillars — core engineering, intelligent systems,
            and architectural thinking — working together to deliver
            scalable and impactful digital products.
          </p>
        </div>

        {/* Capability Blocks */}
        <div className="space-y-32">

          {capabilities.map((cap, index) => (
            <motion.div
              key={cap.category}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              className="relative grid gap-16 lg:grid-cols-[120px_1fr]"
            >
              {/* Large Index Letter */}
              <div className="relative">
                <span className="text-[140px] font-bold leading-none text-foreground/5">
                  {cap.number}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                  {cap.category}
                </h3>

                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
                  {cap.subtitle}
                </p>

                <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
                  {cap.description}
                </p>

                {/* Elegant Divider */}
                <div className="mt-10 h-px w-full bg-border/40" />

                {/* Skills */}
                <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                  {cap.skills.map((skill, i) => (
                    <motion.li
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.05,
                      }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4 text-sm text-muted-foreground"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary" />
                      {skill}
                    </motion.li>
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
