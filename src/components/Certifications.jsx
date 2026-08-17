import { BadgeCheck } from 'lucide-react'
import { certifications } from '../data/profile'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 lg:py-24">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">Certifications</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-xl">
            Continued learning
          </h2>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 0.08}>
              <div className="card-surface p-6 h-full">
                <BadgeCheck className="h-5 w-5 text-accent-500 mb-3" strokeWidth={2} />
                <h3 className="font-semibold text-navy-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm text-navy-600 dark:text-navy-300">{cert.issuer}</p>
                <p className="mt-1 text-sm text-navy-500 dark:text-navy-400">{cert.period}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
