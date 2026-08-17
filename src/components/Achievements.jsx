import { ArrowUpRight, Trophy } from 'lucide-react'
import { achievements } from '../data/profile'
import Reveal from './Reveal'

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 lg:py-28">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">Coding & Achievements</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-xl">
            Consistent practice, measurable progress
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-3 gap-5">
          {achievements.map((item, idx) => {
            const content = (
              <div className="card-surface p-7 h-full flex flex-col hover:border-accent-300 dark:hover:border-accent-600 transition-colors">
                <Trophy className="h-5 w-5 text-accent-500 mb-4" strokeWidth={2} />
                <p className="text-3xl sm:text-4xl font-display font-bold text-navy-900 dark:text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-navy-700 dark:text-navy-200 font-medium">{item.label}</p>
                {item.detail && (
                  <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{item.detail}</p>
                )}
                {item.link && (
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 dark:text-accent-400">
                    View profile
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                  </span>
                )}
              </div>
            )

            return (
              <Reveal key={item.label} delay={idx * 0.08}>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noreferrer" className="block h-full">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
