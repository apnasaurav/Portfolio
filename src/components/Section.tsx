import type { ReactNode } from 'react'
import { sections } from '../data/portfolio.ts'

export default function Section({ id, children }: { id: keyof typeof sections; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 className="section-heading" id={`${id}-heading`}>
        {sections[id].heading}
      </h2>
      {children}
    </section>
  )
}
