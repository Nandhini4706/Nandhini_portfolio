import { motion } from 'framer-motion'
import { ArrowRight, FileDown } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon } from './BrandIcons'

const techLabels = ['Java', 'Spring Boot', 'React', 'MySQL', 'AI']

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent-400/10 dark:bg-accent-500/10 blur-3xl"
      />

      <div className="section-shell grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-10 items-center">
        <div className="order-2 lg:order-1">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-4"
          >
            {profile.name}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.08}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-navy-900 dark:text-white leading-[1.1]"
          >
            {profile.role}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.16}
            className="mt-3 text-lg font-medium text-accent-600 dark:text-accent-400"
          >
            {profile.subRole}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.24}
            className="mt-6 text-xl text-navy-700 dark:text-navy-200 leading-snug max-w-xl"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.32}
            className="mt-4 text-base text-navy-500 dark:text-navy-400 max-w-lg leading-relaxed"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.4}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent-500 hover:bg-accent-600 text-white px-6 py-3 text-sm font-semibold shadow-soft transition-colors"
            >
              View Projects
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </a>
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-navy-200 dark:border-navy-700 text-navy-800 dark:text-navy-100 px-6 py-3 text-sm font-semibold hover:border-accent-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              <FileDown className="h-4 w-4" strokeWidth={2.2} />
              Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-600 dark:text-navy-300 hover:text-accent-600 dark:hover:text-accent-400 transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative flex flex-col items-center">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent-400/20 to-navy-300/10 dark:from-accent-500/15 dark:to-navy-700/20 -z-10"
            />
            <div className="relative h-64 w-64 sm:h-80 sm:w-80 rounded-[1.75rem] overflow-hidden border-2 border-white dark:border-navy-800 shadow-soft dark:shadow-soft-dark bg-navy-100 dark:bg-navy-900">
              <img
                src={profile.photo}
                alt="Portrait of Nandhini M"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-5 flex w-full max-w-[320px] flex-wrap justify-center gap-2">
              {techLabels.map((label) => (
                <span
                  key={label}
                  className="font-mono text-[11px] tracking-wide px-2.5 py-1 rounded-full bg-white dark:bg-navy-900 border border-navy-100 dark:border-navy-700 text-navy-600 dark:text-navy-300 shadow-sm"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
