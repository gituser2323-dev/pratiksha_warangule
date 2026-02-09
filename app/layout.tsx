import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"

import "./globals.css"
import SmoothScroll from "@/components/portfolio/SmoothScroll"
import CustomCursor from "@/components/CustomCursor"


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "PRATIKSHA WARANGULE - Full Stack Developer & AI Engineer",
  description:
    "Building intelligent, scalable web applications by combining modern full-stack development with AI-driven automation.",
}

export const viewport: Viewport = {
  themeColor: "#161b22",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#0F1115] text-[#EAEAEA]">
       <CustomCursor/>
       <SmoothScroll>{children}</SmoothScroll> 

      </body>
    </html>
  )
}
