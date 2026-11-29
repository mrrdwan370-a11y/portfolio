import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { iconMap } from './icons'
import { skillGroups } from '../data/skills'
import { getVideo } from '../data/videos'
import { useLang } from '../i18n/LanguageContext'
import VideoPlayer from './VideoPlayer'

export default function Skills() {
  const { lang, t } = useLang()

  return (
    <Section
      id="skills"
      eyebrow={t.skills.eyebrow}
      title={t.skills.title}
      subtitle={t.skills.subtitle}
    >
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {skillGroups.map((group, index) => {
          const Icon = iconMap[group.icon] || iconMap.Code2
          return (
            <Reveal key={group.id} delay={index * 0.05}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5 sm:p-6 transition duration-500 hover:-translate-y-1 hover:border-violet-400/25 hover:bg-white/[0.045] hover:shadow-glow">
                <div
                  aria-hidden="true"
                  className="absolute -end-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl transition duration-500 group-hover:bg-violet-500/20"
                />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">{group.title[lang]}</h3>
                </div>
                <ul className="relative mt-5 grid gap-3 sm:grid-cols-2">
                  {group.items.map((item) => {
                    const video = getVideo(item.id)
                    return (
                      <li key={item.id} className="min-w-0">
                        {video ? (
                          <div>
                            <VideoPlayer video={video} title={item.label} size="sm" note={false} />
                            <p className="mt-2 truncate text-xs font-medium text-slate-300">{item.label}</p>
                          </div>
                        ) : (
                          <span className="chip transition duration-300 group-hover:border-white/15 group-hover:text-slate-100">
                            {item.label}
                          </span>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
      <p className="mt-6 text-[11px] leading-relaxed text-slate-500">{t.videos.note}</p>
    </Section>
  )
}
