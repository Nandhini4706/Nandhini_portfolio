import { Mail, Code2 } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LinkedIn', value: 'nandhini-m', href: profile.linkedin, icon: LinkedinIcon },
  { label: 'GitHub', value: 'Nandhini4706', href: profile.github, icon: GithubIcon },
  { label: 'LeetCode', value: 'shine_07', href: profile.leetcode, icon: Code2 },
]

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="section-shell">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow mb-3 justify-center">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white">
            Let's build something meaningful.
          </h2>
          <p className="mt-4 text-navy-600 dark:text-navy-300 leading-relaxed">
            I'm looking for full-stack and Java developer opportunities where I can build
            AI-powered applications and grow as an engineer. If that's what you're hiring for,
            I'd like to hear from you.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {links.map((link, idx) => (
            <Reveal key={link.label} delay={idx * 0.06}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                className="card-surface p-5 flex flex-col items-center text-center gap-2 hover:border-accent-300 dark:hover:border-accent-600 transition-colors"
              >
                <link.icon className="h-5 w-5 text-accent-500" strokeWidth={2} />
                <span className="text-xs text-navy-500 dark:text-navy-400">{link.label}</span>
                <span className="text-sm font-medium text-navy-800 dark:text-navy-100 break-all">
                  {link.value}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
