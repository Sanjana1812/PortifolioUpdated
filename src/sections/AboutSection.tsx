import { about } from '../../data/portfolio.js'

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-6 border border-[rgba(243,238,227,0.12)] bg-[#211f1f]/30 p-4 md:p-6">
      <h2 className="font-serif text-4xl font-bold tracking-[-0.02em] text-[#f3eee3] md:text-5xl">
        {about.title}
      </h2>
      <div className="mt-6 max-w-3xl space-y-5 font-mono text-sm leading-relaxed text-[#f3eee3] md:text-[15px] md:leading-[1.8]">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  )
}
