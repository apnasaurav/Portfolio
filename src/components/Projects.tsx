import { projects, type Project } from '../data/portfolio.ts'
import Icon from './Icon.tsx'
import Section from './Section.tsx'
import TechLogo, { TechList } from './TechLogo.tsx'

/** Preserves the selected project order across the single- and two-column layouts. */
export default function Projects() {
  return (
    <Section id="projects">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
    </Section>
  )
}

/** Gives repeated links such as "View code" a project-specific accessible name. */
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project" data-reveal>
      <div className="project-preview">
        <Preview preview={project.preview} />
      </div>
      <div className="flex grow flex-col p-5 sm:p-6 lg:p-7">
        <h3 className="text-xl leading-snug font-semibold">{project.title}</h3>
        <p className="mt-3 mb-5 text-secondary">{project.description}</p>
        <div className="mt-auto">
          <TechList ids={project.tech} label="Built with" />
        </div>
        <div className="project-links mt-4 flex flex-wrap gap-x-6">
          {project.links.map(({ label, href }) => (
            <a key={href} href={href} aria-label={`${label}: ${project.title}`} className="text-link">
              {label} <Icon name="arrow" />
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}

/** Renders a responsive screenshot, phone gallery or deployment diagram for a project. */
function Preview({ preview }: { preview: Project['preview'] }) {
  if (preview.kind === 'screenshot') {
    return (
      <img
        {...preview.image}
        sizes="auto, (min-width: 48rem) min(49rem, 45vw), calc(100vw - 2.5rem)"
        loading="lazy"
        decoding="async"
        className="w-full"
      />
    )
  }

  if (preview.kind === 'phones') {
    return (
      <div className="flex items-start gap-[4%] p-[5%]">
        {preview.images.map((image) => (
          <img
            key={image.src}
            {...image}
            sizes="auto, (min-width: 48rem) min(13.5rem, 12.5vw), 27vw"
            loading="lazy"
            decoding="async"
            className="min-w-0 flex-1 rounded-lg border border-line"
          />
        ))}
      </div>
    )
  }

  return (
    <ol className="pipeline" aria-label="Deployment workflow">
      {preview.steps.map(({ title, tech, detail }) => (
        <li key={title}>
          <span className="pipeline-node">
            <TechLogo id={tech} className="size-6 lg:size-8" />
          </span>
          <span className="font-medium">{title}</span>
          <span className="meta">{detail}</span>
        </li>
      ))}
    </ol>
  )
}
