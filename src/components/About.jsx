import { CheckCircle2 } from 'lucide-react'
import { aboutPoints, highlights } from '../data/profile'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">About</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-2xl">
           Final-year Biomedical Engineering student focused on building practical software solutions with Java, Spring Boot, React, and AI integration.
          </h2>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal delay={0.05}>
            <ul className="space-y-4">
              {aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 text-accent-500 shrink-0" strokeWidth={2} />
                  <span className="text-navy-700 dark:text-navy-200 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="card-surface p-5 sm:p-6 hover:border-accent-300 dark:hover:border-accent-600 transition-colors"
                >
                  <p className="text-2xl sm:text-3xl font-display font-bold text-navy-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{item.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
