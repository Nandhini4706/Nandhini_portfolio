import { Code2, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const socials = [
  { icon: GithubIcon, href: profile.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: profile.linkedin, label: 'LinkedIn' },
  { icon: Code2, href: profile.leetcode, label: 'LeetCode' },
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 dark:border-navy-800 py-10">
      <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-bold text-navy-900 dark:text-white">{profile.name}</p>
          <p className="text-sm text-navy-500 dark:text-navy-400 mt-1">
            Software Developer · Java Full Stack Developer · AI Integration
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={s.label}
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-navy-200 dark:border-navy-700 text-navy-500 dark:text-navy-400 hover:text-accent-600 dark:hover:text-accent-400 hover:border-accent-300 dark:hover:border-accent-600 transition-colors"
            >
              <s.icon className="h-4 w-4" strokeWidth={2} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
