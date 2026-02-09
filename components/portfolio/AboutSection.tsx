"use client"

import { motion } from "framer-motion"

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative px-6 py-36 lg:px-20"
    >
      {/* Background Depth Layer */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute left-1/2 top-[-30%] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-primary/7 blur-[220px]" />
        <div className="absolute right-[-10%] bottom-[-20%] h-[600px] w-[600px] rounded-full bg-white/5 blur-[180px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        viewport={{ once: true }}
        className="mx-auto w-full max-w-6xl"
      >
        <div className="grid gap-24 lg:grid-cols-2">

          {/* LEFT SIDE – STORY */}
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.45em] text-muted-foreground">
              ABOUT
            </span>

            <h2 className="mt-8 text-5xl font-semibold leading-[1.1] tracking-tight text-foreground">
              Crafting scalable systems
              <span className="block bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                with intelligence & clarity.
              </span>
            </h2>

            <p className="mt-10 text-lg leading-relaxed text-muted-foreground">
              I design production-grade digital platforms that combine
              modern full-stack engineering with applied artificial intelligence.
              My work is driven by architectural thinking, performance discipline,
              and long-term maintainability.
            </p>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              I focus on building systems that are not just technically strong,
              but strategically designed to scale, adapt, and deliver meaningful
              real-world outcomes.
            </p>

            {/* Subtle Quote Block */}
            <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-foreground/80 italic">
                “Great products are built where engineering depth meets
                thoughtful experience.”
              </p>
            </div>
          </div>

          {/* RIGHT SIDE – FLOATING GLASS CARDS */}
          <div className="relative space-y-10">

            {[
              {
                title: "System Architecture",
                desc: "Designing modular, scalable backend and frontend structures built for long-term evolution.",
              },
              {
                title: "Performance Engineering",
                desc: "Optimizing systems for speed, efficiency, and reliability under production-level load.",
              },
              {
                title: "AI Integration",
                desc: "Embedding intelligent automation and data-driven capabilities into modern web platforms.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
              >
                {/* Premium gradient border glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <h3 className="relative text-2xl font-semibold text-foreground">
                  {item.title}
                </h3>

                <p className="relative mt-5 text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Philosophy Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-28 border-t border-white/10 pt-14"
        >
          <p className="max-w-4xl text-2xl leading-relaxed text-foreground/80">
            My mission is to bridge modern web engineering with intelligent
            systems — building products that are architecturally sound,
            performance-driven, and strategically impactful.
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
