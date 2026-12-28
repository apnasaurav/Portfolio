import { credentials } from '../data/portfolio.ts'
import Icon from './Icon.tsx'
import Section from './Section.tsx'
import TechLogo from './TechLogo.tsx'

/** Groups credentials and awards, linking to verification pages when available. */
export default function Credentials() {
  return (
    <Section id="credentials">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        {credentials.map((group) => (
          <div key={group.title} data-reveal>
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <ul className="mt-2 divide-y divide-line">
              {group.items.map(({ title, detail, icon, date, href }) => (
                <li key={title} className="credential flex items-start gap-3 py-4">
                  {icon === 'degree' || icon === 'award' ? (
                    <Icon name={icon} className="mt-1 size-6 shrink-0 text-accent" />
                  ) : (
                    <TechLogo id={icon} className="mt-1 size-6" />
                  )}
                  <div className="grow">
                    {href ? (
                      <a href={href} className="text-link font-medium">
                        {title} <Icon name="arrow" className="inline size-3.5" />
                      </a>
                    ) : (
                      <span className="font-medium">{title}</span>
                    )}
                    <p className="text-sm text-secondary">{detail}</p>
                  </div>
                  {date && <span className="meta shrink-0 pt-0.5">{date}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
