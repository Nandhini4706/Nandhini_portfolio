import {
  Coffee,
  Database,
  Boxes,
  Network,
  Layers,
  Leaf,
  Webhook,
  Code2,
  Wind,
  Atom,
  GitBranch,
  Terminal,
  Send,
  Cloud,
  Braces,
} from 'lucide-react'
import { skillGroups } from '../data/profile'
import Reveal from './Reveal'
import { GithubIcon } from './BrandIcons'

const iconMap = {
  Java: { icon: Coffee, color: 'text-orange-500' },
  SQL: { icon: Database, color: 'text-sky-500' },
  'Object-Oriented Programming': { icon: Boxes, color: 'text-accent-500' },
  'Data Structures & Algorithms': { icon: Network, color: 'text-violet-500' },
  DBMS: { icon: Database, color: 'text-sky-500' },
  'Spring Boot': { icon: Leaf, color: 'text-green-600' },
  'REST API Development': { icon: Webhook, color: 'text-accent-500' },
  Hibernate: { icon: Layers, color: 'text-amber-600' },
  ORM: { icon: Layers, color: 'text-amber-600' },
  HTML: { icon: Code2, color: 'text-orange-500' },
  'Tailwind CSS': { icon: Wind, color: 'text-sky-400' },
  ReactJS: { icon: Atom, color: 'text-sky-500' },
  MySQL: { icon: Database, color: 'text-blue-500' },
  Git: { icon: GitBranch, color: 'text-orange-600' },
  GitHub: { icon: GithubIcon, color: 'text-navy-700 dark:text-navy-200' },
  'IntelliJ IDEA': { icon: Terminal, color: 'text-orange-500' },
  'VS Code': { icon: Code2, color: 'text-sky-500' },
  Postman: { icon: Send, color: 'text-orange-500' },
  AWS: { icon: Cloud, color: 'text-amber-600' },
}

function SkillIcon({ name }) {
  const entry = iconMap[name] || { icon: Braces, color: 'text-accent-500' }
  const Icon = entry.icon
  return <Icon className={`h-4 w-4 ${entry.color}`} strokeWidth={2} />
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-navy-50/60 dark:bg-navy-900/30">
      <div className="section-shell">
        <Reveal>
          <p className="eyebrow mb-3">Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white max-w-xl">
            Technologies I build with
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 0.06}>
              <div className="card-surface p-6 h-full">
                <h3 className="font-display font-semibold text-navy-900 dark:text-white mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5">
                      <SkillIcon name={skill} />
                      <span className="text-sm text-navy-700 dark:text-navy-200">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
