"use client"

import { motion } from "framer-motion"

export default function FinalSection() {
  return (
    <section className="relative px-6 py-56 lg:px-20 overflow-hidden">

      {/* Subtle Primary Glow */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[250px]" />
      </div>

      <div className="mx-auto max-w-7xl text-center">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          viewport={{ once: true }}
          className="text-[12vw] font-semibold leading-none tracking-tight"
        >
          <span className="text-foreground">
          PRATIKSHA 
          </span>{" "}
          <span className="text-primary">
          WARANGULE
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          viewport={{ once: true }}
          className="mt-10 font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground"
        >
          Full Stack Engineering • Intelligent Systems
        </motion.p>

      </div>
    </section>
  )
}
