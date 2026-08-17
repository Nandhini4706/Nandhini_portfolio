import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import { GithubIcon } from './BrandIcons'

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null
  const { caseStudy } = project

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-start sm:items-center justify-center bg-navy-950/60 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl my-8 sm:my-0 card-surface bg-white dark:bg-navy-900 p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="case-study-title" className="text-2xl font-bold text-navy-900 dark:text-white">
                {project.title}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="shrink-0 h-9 w-9 inline-flex items-center justify-center rounded-full border border-navy-200 dark:border-navy-700 text-navy-600 dark:text-navy-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="eyebrow mb-2">Overview</p>
                <p className="text-navy-700 dark:text-navy-200 leading-relaxed">{caseStudy.overview}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Problem</p>
                <p className="text-navy-700 dark:text-navy-200 leading-relaxed">{caseStudy.problem}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Solution</p>
                <p className="text-navy-700 dark:text-navy-200 leading-relaxed">{caseStudy.solution}</p>
              </div>
              <div>
                <p className="eyebrow mb-3">Technology Stack</p>
                <dl className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">Frontend</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.frontend}</dd>
                  </div>
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">Backend</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.backend}</dd>
                  </div>
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">Database</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.database}</dd>
                  </div>
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">Authentication</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.auth}</dd>
                  </div>
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3 sm:col-span-2">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">AI / OCR Integration</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.aiOcr}</dd>
                  </div>
                  <div className="rounded-lg bg-navy-50 dark:bg-navy-800 p-3 sm:col-span-2">
                    <dt className="text-navy-500 dark:text-navy-400 text-xs uppercase tracking-wide">REST API Communication</dt>
                    <dd className="text-navy-800 dark:text-navy-100 mt-1">{caseStudy.stack.api}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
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
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
