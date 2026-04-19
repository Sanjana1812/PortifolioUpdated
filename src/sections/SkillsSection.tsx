import { skills } from '../../data/portfolio.js'

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-6 border border-[rgba(243,238,227,0.12)] bg-[#211f1f]/30 p-4 md:p-6">
      <h2 className="font-mono text-lg font-semibold text-[#f3eee3] md:text-xl">
        {skills.title}
      </h2>
      <ul className="mt-4 flex flex-col gap-2 font-mono text-sm text-[#f3eee3] md:text-[15px]">
        {skills.items.map((item) => (
          <li key={item}>
            <span className="text-[#8a84b0]">—</span> {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
