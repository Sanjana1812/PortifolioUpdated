import { site } from '../../data/portfolio.js'

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-dvh w-56 shrink-0 flex-col border-r border-[rgba(243,238,227,0.12)] bg-[#1a1818]/95 backdrop-blur-sm md:w-60">
      <div className="border-b border-[rgba(243,238,227,0.12)] px-4 py-5">
        <a
          href="#hero"
          className="font-mono text-xs font-semibold tracking-[0.2em] text-[#f3eee3] no-underline"
        >
          {site.sidebarBrand}
        </a>
        <p className="mt-2 font-mono text-[10px] leading-snug text-[#f3eee3]/55">
          {site.name}
        </p>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-2 py-4">
        {site.nav.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="rounded-sm px-3 py-2 font-mono text-[11px] tracking-wide text-[#f3eee3] no-underline transition-colors hover:bg-[rgba(138,132,176,0.12)]"
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="border-t border-[rgba(243,238,227,0.12)] px-3 py-4">
        <p className="font-mono text-[9px] leading-relaxed text-[#f3eee3]/45">
          {site.footerNote}
        </p>
      </div>
    </aside>
  )
}
