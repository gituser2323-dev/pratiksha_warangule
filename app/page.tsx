import Navigation from "@/components/portfolio/navigation"
import HeroSection from "@/components/portfolio/hero-section"
import CapabilitiesSection from "@/components/portfolio/capabilities-section"
import WorkSection from "@/components/portfolio/work-section"
import CaseStudySection from "@/components/portfolio/case-study-section"
import ArchitectureSection from "@/components/portfolio/architecture-section"
import PhilosophySection from "@/components/portfolio/philosophy-section"
import ExperienceSection from "@/components/portfolio/experience-section"
import StackSection from "@/components/portfolio/stack-section"
import ContactSection from "@/components/portfolio/contact-section"
import Footer from "@/components/portfolio/footer"
import AboutSection from "@/components/portfolio/AboutSection"
import FinalSection from "@/components/portfolio/FinalSection"

export default function Page() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection/>
        <CapabilitiesSection />
        <WorkSection />
        <CaseStudySection />
        <ArchitectureSection />
        <PhilosophySection />
        <ExperienceSection />
        <StackSection />
        <ContactSection />

        <FinalSection />
      </main>
      <Footer />
    </>
  )
}
