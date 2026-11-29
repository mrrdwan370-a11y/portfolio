import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/profile'

const items = [
  { href: profile.github, label: 'GitHub', Icon: Github, external: true },
  { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
  { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail, external: false },
]

export default function SocialLinks({ className = '', compact = false }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {items.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`grid place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-white/[0.07] hover:text-white ${
              compact ? 'h-9 w-9' : 'h-11 w-11'
            }`}
          >
            <Icon className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
