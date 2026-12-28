import { profile, sections } from '../data/portfolio.ts'
import Icon from './Icon.tsx'

/** Builds in-page links from the section IDs and provides a shortcut past the introduction. */
export default function Nav() {
  return (
    <nav aria-label="Main" className="sticky top-0 z-10 border-b border-line bg-background">
      <a className="skip-link" href="#main">Skip to experience</a>
      <div className="shell flex flex-wrap items-center justify-between gap-x-3">
        <a href="#top" className="brand flex items-center gap-2.5 font-semibold tracking-tight">
          <img src="favicon.svg" alt="" width="34" height="34" />
          {profile.name}
        </a>
        <div className="nav-links flex items-center justify-between md:gap-5 lg:gap-9">
          {Object.entries(sections).map(([id, section]) => (
            <a key={id} href={`#${id}`}>{section.label}</a>
          ))}
        </div>
        <div className="flex h-15 items-center gap-2 md:h-18 md:gap-4">
          <button type="button" id="theme" className="icon-button" aria-label="Dark mode" disabled>
            <Icon name="moon" className="moon size-5" />
            <Icon name="sun" className="sun size-5" />
          </button>
          <a className="button button-ink" href="#contact">
            Contact <Icon name="down" />
          </a>
        </div>
      </div>
    </nav>
  )
}
