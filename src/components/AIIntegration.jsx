import { ArrowRight, ArrowDown, Sparkles, CheckCircle2 } from 'lucide-react'
import { aiIntegration } from '../data/profile'
import Reveal from './Reveal'

export default function AIIntegration() {
  return (
    <section id="ai-integration" className="py-20 lg:py-28">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3 inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
            AI Integration
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-2xl">
            {aiIntegration.title}
          </h2>
          <p className="mt-4 text-navy-600 dark:text-navy-300 max-w-2xl leading-relaxed">
            {aiIntegration.description}
          </p>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <Reveal delay={0.08}>
            <ul className="space-y-3">
              {aiIntegration.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 text-accent-500 shrink-0" strokeWidth={2} />
                  <span className="text-navy-700 dark:text-navy-200">{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="card-surface p-6 sm:p-8">
              <p className="eyebrow mb-6">Request flow</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                {aiIntegration.flow.map((step, idx) => (
                  <div key={step} className="flex sm:flex-col items-center gap-3 sm:gap-2 sm:flex-1">
                    <div className="flex-1 sm:flex-none w-full text-center px-3 py-3 rounded-xl bg-navy-50 dark:bg-navy-800 border border-navy-100 dark:border-navy-700">
                      <span className="font-mono text-xs sm:text-sm text-navy-800 dark:text-navy-100">
                        {step}
                      </span>
                    </div>
                    {idx < aiIntegration.flow.length - 1 && (
                      <>
                        <ArrowDown className="h-4 w-4 text-accent-400 sm:hidden shrink-0" strokeWidth={2} />
                        <ArrowRight className="h-4 w-4 text-accent-400 hidden sm:block shrink-0" strokeWidth={2} />
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
