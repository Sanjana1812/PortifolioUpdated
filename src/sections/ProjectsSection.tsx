import { projects } from '../../data/portfolio.js'
import { TechnicalCard } from '../components/TechnicalCard'

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-6 space-y-6">
      {projects.map((project) => (
        <TechnicalCard key={project.id} project={project} />
      ))}
    </section>
  )
}
