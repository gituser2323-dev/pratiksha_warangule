"use client"

import { motion } from "framer-motion"

export default function CaseStudySection() {
  return (
    <section className="relative px-6 py-40 lg:px-20">
      {/* Background Depth */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute right-[-15%] top-[20%] h-[700px] w-[700px] rounded-full bg-primary/6 blur-[200px]" />
      </div>

      <div className="mx-auto max-w-6xl">

        {/* Section Label */}
        <div className="mb-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
            04 · Case Study
          </span>
        </div>

        {/* Project Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl font-semibold tracking-tight text-foreground">
            AI Workflow Automator
          </h2>

          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">
            A modular automation system that transforms manual,
            repetitive data processing into an intelligent,
            API-driven orchestration pipeline.
          </p>
        </motion.div>

        {/* Divider */}
        <div className="mt-20 h-px w-full bg-border/40" />

        {/* Structured Breakdown */}
        <div className="mt-20 grid gap-20 md:grid-cols-3">

          {[
            {
              title: "Challenge",
              content:
                "Manual multi-source data extraction created bottlenecks in operational workflows. Repetitive formatting and validation tasks consumed hours of engineering effort and slowed decision-making cycles.",
            },
            {
              title: "Approach",
              content:
                "Designed a layered Python architecture with API connectors, validation pipelines, transformation modules, and structured output handlers — built for scalability and extension.",
            },
            {
              title: "Outcome",
              content:
                "Significantly reduced manual effort while improving data accuracy and reliability. The system now autonomously integrates multiple data sources and scales with minimal configuration overhead.",
            },
          ].map((block, index) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold text-foreground">
                {block.title}
              </h3>

              <p className="mt-6 leading-relaxed text-muted-foreground">
                {block.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-28"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Technology Stack
          </span>

          <div className="mt-8 flex flex-wrap gap-4">
            {[
              "Python",
              "REST APIs",
              "Data Processing",
              "Automation",
              "Clean Architecture",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/5 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground backdrop-blur-xl"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
