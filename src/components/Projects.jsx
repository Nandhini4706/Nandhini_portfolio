import { useState } from 'react'
import { ExternalLink, FileText } from 'lucide-react'
import { projects } from '../data/profile'
import Reveal from './Reveal'
import CaseStudyModal from './CaseStudyModal'
import { GithubIcon } from './BrandIcons'

function TechBadge({ label }) {
  return (
    <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-navy-50 dark:bg-navy-800 border border-navy-100 dark:border-navy-700 text-navy-600 dark:text-navy-300">
      {label}
    </span>
  )
}

function FeaturedProjectCard({ project, onOpenCaseStudy }) {
  return (
    <Reveal>
      <div className="card-surface p-7 sm:p-9 relative overflow-hidden">
        <span className="eyebrow mb-4 inline-block">Featured Project</span>
        <h3 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
          {project.title}
        </h3>
        <p className="mt-4 text-navy-600 dark:text-navy-300 leading-relaxed max-w-2xl">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2">
          {project.features.map((f) => (
            <p key={f} className="text-sm text-navy-600 dark:text-navy-300 flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-accent-500 shrink-0" />
              {f}
            </p>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 hover:bg-accent-600 text-white px-5 py-2.5 text-sm font-semibold transition-colors"
          >
            Live Demo
            <ExternalLink className="h-4 w-4" strokeWidth={2.2} />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-navy-200 dark:border-navy-700 text-navy-800 dark:text-navy-100 px-5 py-2.5 text-sm font-semibold hover:border-accent-400 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            View on GitHub
          </a>
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-600 dark:text-navy-300 hover:text-accent-600 dark:hover:text-accent-400 px-2 py-2.5 transition-colors"
          >
            <FileText className="h-4 w-4" strokeWidth={2.2} />
            View Case Study
          </button>
        </div>
      </div>
    </Reveal>
  )
}

function ProjectCard({ project, delay }) {
  return (
    <Reveal delay={delay}>
      <div className="card-surface p-6 sm:p-7 h-full flex flex-col">
        <h3 className="text-lg font-bold text-navy-900 dark:text-white">{project.title}</h3>
        <p className="mt-3 text-sm text-navy-600 dark:text-navy-300 leading-relaxed">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>

        <ul className="mt-4 space-y-1.5">
          {project.features.map((f) => (
            <li key={f} className="text-sm text-navy-500 dark:text-navy-400 flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-accent-400 shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy-700 dark:text-navy-200 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
          >
            <GithubIcon className="h-4 w-4" />
            View on GitHub
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const [activeCaseStudy, setActiveCaseStudy] = useState(null)
  const featured = projects.find((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-20 lg:py-28 bg-navy-50/60 dark:bg-navy-900/30">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">Projects</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-xl">
            What I've built
          </h2>
        </Reveal>

        <div className="mt-12">
          <FeaturedProjectCard project={featured} onOpenCaseStudy={setActiveCaseStudy} />
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-6">
          {others.map((project, idx) => (
            <ProjectCard key={project.id} project={project} delay={0.08 * (idx + 1)} />
          ))}
        </div>
      </div>

      <CaseStudyModal project={activeCaseStudy} onClose={() => setActiveCaseStudy(null)} />
    </section>
  )
}
