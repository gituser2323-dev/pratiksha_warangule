"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".reveal", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-center px-6 lg:px-20"
    >
      {/* Subtle Radial Depth */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute left-1/2 top-[-20%] h-[800px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[200px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">

        {/* Label */}
        <span className="reveal font-mono text-[11px] uppercase tracking-[0.4em] text-muted-foreground">
          PORTFOLIO • 2026
        </span>

        {/* Name */}
        <h1 className="reveal mt-8 text-6xl font-semibold leading-[1.05] tracking-tight sm:text-7xl md:text-8xl lg:text-[7rem]">
          <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Pratiksha Warangule
          </span>
        </h1>

        {/* Role */}
        <h2 className="reveal mt-10 text-2xl font-medium text-foreground/80">
          FULL Stack Engineer · AI-Powered Development
        </h2>

        {/* Description (based on resume) */}
        <p className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Full Stack Developer skilled in building responsive web applications
          using React.js, Node.js, and modern technologies. Experienced in
          integrating RESTful APIs, developing secure backend systems,
          and creating user-friendly digital platforms with scalable architecture.
        </p>

        {/* Premium Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-14 flex flex-wrap items-center gap-6"
        >
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative inline-flex items-center rounded-md bg-primary px-9 py-4 text-sm font-medium text-primary-foreground shadow-lg"
          >
            <span className="relative z-10">Explore Projects</span>
            <span className="absolute inset-0 rounded-md bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="group relative inline-flex items-center rounded-md border border-border px-9 py-4 text-sm font-medium text-foreground"
          >
            <span className="relative z-10">Contact Me</span>
            <span className="absolute inset-0 rounded-md bg-foreground/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </motion.a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 right-6 lg:right-20">
        <ArrowDown className="h-4 w-4 animate-bounce text-muted-foreground/60" />
      </div>
    </section>
  )
}
