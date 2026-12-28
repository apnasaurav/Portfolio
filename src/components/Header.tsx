import { impact, profile } from '../data/portfolio.ts'
import Icon from './Icon.tsx'

/** Groups the profile and its impact figures in a single page banner. */
export default function Header() {
  return (
    <header>
      <Introduction />
      <ImpactStats />
    </header>
  )
}

/** Provides the on-screen introduction and the printed resume's summary and contact details. */
function Introduction() {
  return (
    <div className="hero">
      <div className="portrait enter step-1">
        <img {...profile.photo} sizes="(min-width: 48rem) 20rem, 7rem" fetchPriority="high" decoding="async" />
      </div>
      <div className="min-w-0">
        <p className="eyebrow enter flex items-center gap-1.5 max-md:justify-center">
          <Icon name="pin" className="size-4 text-accent" /> {profile.location}
        </p>
        <h1 className="enter step-1">
          {profile.name}<span aria-hidden="true" className="text-accent">.</span>
        </h1>
        <ul className="specialties enter step-2" aria-label="Specialties">
          {profile.specialties.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="tagline enter step-2">{profile.tagline}</p>
        <p className="print-role hidden">{profile.role}</p>
        <div className="print-contact hidden">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin}>{profile.linkedin.replace('https://www.', '')}</a>
          <a href={profile.github}>{profile.github.replace('https://', '')}</a>
        </div>
        <p className="hidden print:block">{profile.resumeSummary}</p>
        <HeaderActions />
      </div>
    </div>
  )
}

/** Retains accessible names for the optional resume download and icon-only social links. */
function HeaderActions() {
  return (
    <div className="actions enter step-3">
      {profile.resume && (
        <a href={profile.resume} download className="button button-primary">
          <Icon name="download" className="size-4.5" />
          <span><span className="max-sm:sr-only">Download </span>Resume</span>
        </a>
      )}
      <a href={`mailto:${profile.email}`} className="button">
        <Icon name="mail" className="size-4.5" /> Email me
      </a>
      <a href={profile.linkedin} className="social" title="LinkedIn">
        <img src="images/logos/companies/linkedin.svg" alt="" width="20" height="20" />
        <span className="max-lg:sr-only">LinkedIn</span>
      </a>
      <a href={profile.github} className="social" title="GitHub">
        <img src="images/logos/tech/github.svg" alt="" className="logo-mono" width="21" height="21" />
        <span className="max-lg:sr-only">GitHub</span>
      </a>
    </div>
  )
}

/** Pairs each headline figure with its label in a description list. */
function ImpactStats() {
  return (
    <dl className="impact enter step-3" aria-label="Impact">
      {impact.map(({ value, unit, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}<span>{unit}</span></dd>
        </div>
      ))}
    </dl>
  )
}
