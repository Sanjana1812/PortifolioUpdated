export type PortfolioProject = {
  id: string
  name: string
  statusLabel: string
  description: string[]
  architecturePlaceholder: string
  tables: string[]
}

export const site: {
  name: string
  sidebarBrand: string
  nav: { id: string; label: string }[]
  footerNote: string
}

export const heroTerminal: {
  windowTitle: string
  typingSpeedMs: number
  codeLines: string[]
}

export const projects: PortfolioProject[]

export const learningLab: {
  title: string
  sprintSubheader: string
  subtext: string
  heatmapWeeks: number[][]
  heatmapLegendLess: string
  heatmapLegendMore: string
}

export const about: {
  title: string
  paragraphs: string[]
}

export const skills: {
  title: string
  items: string[]
}
