"use client"

import { motion, useMotionValue, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useRef } from "react"

export default function WorkSection() {
  const projects = [
    {
      title: "AI Workflow Automator",
      description:
        "Python-based automation pipeline that processes structured data, integrates with third-party APIs, and generates actionable business insights through intelligent orchestration.",
      tags: ["Python", "API Integration", "Automation"],
      year: "2026",
    },
    {
      title: "Full Stack Analytics Dashboard",
      description:
        "Real-time analytics platform built with React and Node.js, featuring interactive data visualization, role-based authentication, and optimized query performance.",
      tags: ["React", "Node.js", "SQL", "Auth"],
      year: "2025",
    },
    {
      title: "Portfolio System",
      description:
        "Performance-optimized personal portfolio built with Next.js and Tailwind CSS.",
      tags: ["Next.js", "Tailwind CSS", "TypeScript"],
      year: "2025",
    },
  ]

  return (
    <section className="relative px-6 py-40 lg:px-20" id="work">
      <div className="mx-auto max-w-7xl space-y-20">

        {projects.map((project, index) => {
          const ref = useRef<HTMLDivElement>(null)

          const rotateX = useMotionValue(0)
          const rotateY = useMotionValue(0)

          const springX = useSpring(rotateX, { stiffness: 150, damping: 20 })
          const springY = useSpring(rotateY, { stiffness: 150, damping: 20 })

          const handleMouseMove = (e: React.MouseEvent) => {
            if (!ref.current) return

            const rect = ref.current.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top

            const centerX = rect.width / 2
            const centerY = rect.height / 2

            rotateX.set((y - centerY) / 25)
            rotateY.set((centerX - x) / 25)
          }

          const handleMouseLeave = () => {
            rotateX.set(0)
            rotateY.set(0)
          }

          return (
            <motion.div
              key={project.title}
              ref={ref}
              style={{
                rotateX: springX,
                rotateY: springY,
                transformPerspective: 1200,
              }}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="group relative rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-shadow duration-500 hover:shadow-[0_30px_100px_rgba(0,0,0,0.6)]"
            >
              {/* Soft Gradient Overlay */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex flex-col gap-8 lg:flex-row lg:justify-between">

                <div className="max-w-2xl">
                  <h3 className="flex items-center gap-3 text-3xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                    <ArrowUpRight className="h-5 w-5 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </h3>

                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-6xl font-semibold text-foreground/10">
                    {project.year}
                  </span>
                </div>

              </div>
            </motion.div>
          )
        })}

      </div>
    </section>
  )
}
