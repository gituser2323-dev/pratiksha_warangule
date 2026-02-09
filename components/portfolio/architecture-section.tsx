"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const layers = [
  {
    label: "Interface",
    tech: "React / Next.js",
    detail:
      "Component-driven UI with server-side rendering and optimized client hydration",
  },
  {
    label: "Application",
    tech: "Node.js / Express / Python",
    detail:
      "RESTful APIs, authentication flows, and core business logic",
  },
  {
    label: "Intelligence",
    tech: "Python / ML / Automation",
    detail:
      "Intelligent data processing, analysis pipelines, and automated decision-making",
  },
  {
    label: "Persistence",
    tech: "SQL / PostgreSQL / APIs",
    detail:
      "Structured storage, third-party integrations, and managed data flow",
  },
  {
    label: "Output",
    tech: "Insights / Actions",
    detail:
      "Automated workflows, generated reports, and real-time system responses",
  },
]

export default function ArchitectureSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Animate vertical line grow
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: "power3.out",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      )

      // Animate layers stagger
      gsap.from(".layer-item", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      })

      // Animate dots
      gsap.from(".timeline-dot", {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="architecture"
      className="relative px-6 py-40 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            05 · System Architecture
          </span>

          <h2 className="mt-8 text-5xl font-semibold tracking-tight text-foreground">
            How I Design Scalable Systems
          </h2>
        </div>

        {/* Architecture Flow */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="timeline-line absolute left-4 top-0 h-full w-px bg-border/40 origin-top" />

          <div className="space-y-20">

            {layers.map((layer, i) => (
              <div key={layer.label} className="layer-item flex items-start gap-10">

                {/* Dot */}
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background">
                  <div className="timeline-dot h-2 w-2 rounded-full bg-primary" />
                </div>

                {/* Content */}
                <div>
                  <div className="flex flex-wrap items-baseline gap-4">
                    <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                      {layer.label}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/70">
                      {layer.tech}
                    </span>
                  </div>

                  <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
                    {layer.detail}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}
