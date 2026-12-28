import { tech, type TechId } from '../data/portfolio.ts'

interface TechLogoProps {
  id: TechId
  className: string
}

/** Decorative: always place it next to the technology's name. */
export default function TechLogo({ id, className }: TechLogoProps) {
  const logo = tech[id]
  const isMono = 'mono' in logo && logo.mono
  return (
    <img
      src={`images/logos/tech/${id}.svg`}
      alt=""
      loading="lazy"
      decoding="async"
      className={`${className} shrink-0 object-contain ${isMono ? 'logo-mono' : ''}`}
    />
  )
}

/** Labels a technology list by its role in a job or project. */
export function TechList({ ids, label }: { ids: TechId[]; label: string }) {
  return (
    <ul aria-label={label} className="tech-list flex flex-wrap gap-x-4 gap-y-2">
      {ids.map((id) => (
        <li key={id} className="meta flex items-center gap-1.5">
          <TechLogo id={id} className="size-4" />
          {tech[id].name}
        </li>
      ))}
    </ul>
  )
}
