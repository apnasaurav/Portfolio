import { jobs } from '../data/portfolio.ts'
import Section from './Section.tsx'
import { TechList } from './TechLogo.tsx'

/** Distinguishes the employer and client for each role alongside its impact and tools. */
export default function Experience() {
  return (
    <Section id="experience">
      {jobs.map((job) => (
        <article
          key={job.role + job.dates}
          className="job grid gap-6 md:grid-cols-[minmax(14rem,1fr)_2fr] md:gap-10 lg:gap-16"
          data-reveal
        >
          <div>
            <h3 className="text-2xl font-semibold">{job.role}</h3>
            <p className="meta mt-1">{job.dates}</p>
            <ul className="organisations mt-6 space-y-4">
              {job.organisations.map(({ logo, name, relation }) => (
                <li key={name} className="flex items-center gap-3.5">
                  <img
                    src={`images/logos/companies/${logo}`}
                    alt=""
                    loading="lazy"
                    className="h-8 w-14 shrink-0 object-contain object-left"
                  />
                  <div className="leading-snug">
                    <span className="font-semibold">{name}</span>
                    <span className="block text-sm text-secondary">{relation}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold">{job.context}</p>
            <ul className="job-points my-5 max-w-[65ch] list-disc space-y-3 pl-5 marker:text-accent xl:max-w-[75ch]">
              {job.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <TechList ids={job.tech} label="Tools" />
          </div>
        </article>
      ))}
    </Section>
  )
}
