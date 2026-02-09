"use client"

import { motion } from "framer-motion"

const stackCategories = [
  {
    category: "Frontend",
    tools: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    tools: ["Node.js", "Express", "Python", "REST APIs"],
  },
  {
    category: "Data & Database",
    tools: ["SQL", "PostgreSQL", "Data Analysis", "Data Processing"],
  },
  {
    category: "AI & Tooling",
    tools: ["Python Automation", "ML Fundamentals", "Git", "VS Code"],
  },
]

export default function StackSection() {
  return (
    <section className="relative px-6 py-56 lg:px-20">
      {/* Subtle Background Depth */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute right-[-10%] top-[20%] h-[800px] w-[800px] rounded-full bg-primary/5 blur-[220px]" />
      </div>

      <div className="mx-auto max-w-7xl">

        {/* Massive Background Word */}
        <span className="pointer-events-none absolute left-0 top-40 text-[200px] font-bold tracking-tight text-foreground/5 select-none">
          STACK
        </span>

        {/* Header */}
        <div className="mb-40 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            08 · Technical Stack
          </span>

          <h2 className="mt-10 text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
            Engineered Systems.
            <br />
            Structured Tools.
          </h2>

          <p className="mt-8 text-xl leading-relaxed text-muted-foreground">
            My technical stack is organized across layers —
            ensuring clarity, scalability, and intelligent orchestration
            across every system I build.
          </p>
        </div>

        {/* Stack Matrix */}
        <div className="divide-y divide-border/40 border-t border-border/40">

          {stackCategories.map((cat, index) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              className="group grid gap-16 py-20 lg:grid-cols-12"
            >
              {/* Category Column */}
              <div className="lg:col-span-4">
                <h3 className="text-4xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                  {cat.category}
                </h3>
              </div>

              {/* Tools Column */}
              <div className="lg:col-span-8">
                <div className="grid gap-y-6 sm:grid-cols-2">

                  {cat.tools.map((tool) => (
                    <div
                      key={tool}
                      className="relative text-lg text-muted-foreground transition-all duration-300 group-hover:text-foreground"
                    >
                      <span className="absolute -left-6 top-3 h-px w-4 bg-primary/40" />
                      {tool}
                    </div>
                  ))}

                </div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}
