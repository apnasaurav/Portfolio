import { stack, tech } from '../data/portfolio.ts'
import Section from './Section.tsx'
import TechLogo from './TechLogo.tsx'

/** Groups skills by area and resolves each technology ID to its logo and display name. */
export default function Stack() {
  return (
    <Section id="stack">
      <div className="divide-y divide-line">
        {stack.map((group) => (
          <div
            key={group.title}
            className="skill-group grid gap-4 py-5 first:pt-0 last:pb-0 lg:grid-cols-[13rem_minmax(0,1fr)]"
            data-reveal
          >
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
              {group.items.map((id) => (
                <li key={id} className="flex items-center gap-2.5 text-sm leading-snug sm:text-[0.95rem]">
                  <TechLogo id={id} className="size-5 sm:size-6" />
                  {tech[id].name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
