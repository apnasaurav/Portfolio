import { profile } from '../data/portfolio.ts'
import Icon from './Icon.tsx'

const year = new Date().getFullYear()

/** Keeps the email link usable even when the copy button is unavailable. */
export default function Footer() {
  return (
    <footer id="contact">
      <h2 className="meta">Get in touch</h2>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a id="email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <button type="button" id="copy" aria-label="Copy email" className="button" disabled>
          <Icon name="copy" />
          <span aria-live="polite">Copy</span>
        </button>
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
        <p className="mr-auto max-md:w-full">© {year} {profile.name}, {profile.location}</p>
        <a href={profile.linkedin} className="text-link">LinkedIn <Icon name="arrow" /></a>
        <a href={profile.github} className="text-link">GitHub <Icon name="arrow" /></a>
        <a href="#top" className="text-link">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  )
}
