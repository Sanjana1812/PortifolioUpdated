import { GridBackground } from './components/GridBackground'
import { Sidebar } from './components/Sidebar'
import { HeroSection } from './sections/HeroSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { LearningLabSection } from './sections/LearningLabSection'
import { AboutSection } from './sections/AboutSection'
import { SkillsSection } from './sections/SkillsSection'

export default function App() {
  return (
    <div className="relative min-h-dvh text-[#f3eee3]">
      <GridBackground />
      <Sidebar />
      <div className="relative z-10 min-h-dvh pl-56 md:pl-60">
        <main
          id="top"
          className="mx-auto max-w-5xl space-y-10 px-4 py-8 md:space-y-14 md:px-8 md:py-12"
        >
          <HeroSection />
          <ProjectsSection />
          <LearningLabSection />
          <AboutSection />
          <SkillsSection />
        </main>
      </div>
    </div>
  )
}
