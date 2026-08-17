import { GraduationCap } from 'lucide-react'
import { education } from '../data/profile'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-24 bg-navy-50/60 dark:bg-navy-900/30">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">Education</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-xl">
            Academic background
          </h2>
        </Reveal>

        <div className="mt-10 space-y-4 max-w-2xl">
          {education.map((item, idx) => (
            <Reveal key={item.institution} delay={idx * 0.08}>
              <div className="card-surface p-6 flex items-start gap-4">
                <div className="shrink-0 h-10 w-10 rounded-full bg-accent-50 dark:bg-navy-800 flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-accent-500" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900 dark:text-white">{item.institution}</h3>
                  <p className="text-navy-600 dark:text-navy-300 text-sm mt-1">{item.program}</p>
                  <p className="text-navy-500 dark:text-navy-400 text-sm mt-1">
                    {item.period} · {item.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
