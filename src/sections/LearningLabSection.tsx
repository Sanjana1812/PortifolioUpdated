import { learningLab } from '../../data/portfolio.js'
import { CommitGraph } from '../components/CommitGraph'

export function LearningLabSection() {
  return (
    <section id="lab" className="scroll-mt-6 border border-[rgba(243,238,227,0.12)] bg-[#211f1f]/30 p-4 md:p-6">
      <h2 className="font-serif text-4xl font-bold tracking-[-0.02em] text-[#f3eee3] md:text-5xl">
        {learningLab.title}
      </h2>
      <p className="mt-5 border-l-2 border-[#8a84b0] pl-4 font-serif text-lg font-bold leading-snug text-[#f3eee3] md:text-2xl">
        {learningLab.sprintSubheader}
      </p>
      <p className="mt-4 max-w-2xl font-mono text-sm leading-relaxed text-[#f3eee3] md:text-[15px]">
        {learningLab.subtext}
      </p>
      <div className="mt-8">
        <CommitGraph />
      </div>
    </section>
  )
}
