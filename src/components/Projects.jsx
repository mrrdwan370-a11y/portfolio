import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { iconMap } from './icons'
import { conceptProjects, featuredProjects } from '../data/projects'
import { getVideo } from '../data/videos'
import { useLang } from '../i18n/LanguageContext'
import VideoPlayer from './VideoPlayer'
import Lightbox from './ui/Lightbox'

export default function Projects() {
  const { lang, t } = useLang()
  const [openProject, setOpenProject] = useState(null)

  const shotsFor = (project) =>
    project.shots
      ? project.shots.map((shot) => ({ src: shot.src, alt: shot.alt[lang], label: shot.label[lang] }))
      : [{ src: project.image, alt: project.imageAlt[lang], label: null }]

  return (
    <Section
      id="projects"
      eyebrow={t.projects.eyebrow}
      title={t.projects.title}
      subtitle={t.projects.subtitle}
    >
      <div className="flex flex-wrap items-stretch justify-center gap-6">
        {featuredProjects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 0.06}
            className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
          >
            <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-violet-400/25 hover:shadow-glow">
              <div className="relative overflow-hidden">
                <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-tr ${project.accent}`} />
                <button
                  type="button"
                  onClick={() => setOpenProject(project)}
                  aria-label={`${t.projects.viewShots}: ${project.title}`}
                  className="relative block w-full cursor-zoom-in"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt[lang]}
                    width="1200"
                    height="750"
                    loading="lazy"
                    decoding="async"
                    className="relative aspect-[16/10] w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                </button>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900 to-transparent"
                />
                <span
                  className={`absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium backdrop-blur ${
                    project.badge
                      ? 'border-amber-300/25 bg-ink-950/75 text-amber-200'
                      : 'border-emerald-300/25 bg-ink-950/75 text-emerald-200'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${project.badge ? 'bg-amber-400' : 'bg-emerald-400'}`}
                  />
                  {project.badge ? project.badge[lang] : t.projects.deployedNote}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-1 text-xs text-violet-200/80">{project.tagline[lang]}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-slate-400">{project.description[lang]}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li key={tech} className="chip !px-2.5 !py-0.5 !text-[11px]">
                      {tech}
                    </li>
                  ))}
                </ul>

                {project.video ? (
                  <VideoPlayer
                    className="mt-4"
                    video={getVideo(project.video)}
                    title={project.title}
                  />
                ) : null}

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-4 !py-2 text-xs"
                    >
                      {t.projects.live}
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.links.code ? (
                    <a
                      href={project.links.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost !px-4 !py-2 text-xs"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      {t.projects.code}
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-white/[0.08] px-3 py-1.5 text-[11px] text-slate-500">
                      {t.projects.noRepo}
                    </span>
                  )}
                  {project.links.models ? (
                    <a
                      href={project.links.models}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-quiet !px-3 !py-2 text-xs"
                    >
                      {t.projects.models}
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <Reveal>
          <h3 className="font-display text-lg font-semibold text-white">{t.projects.moreTitle}</h3>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">{t.projects.moreSubtitle}</p>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {conceptProjects.map((project, index) => {
            const Icon = iconMap[project.icon] || iconMap.ListChecks
            return (
              <Reveal key={project.id} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-dashed border-white/[0.12] bg-white/[0.015] p-5 transition duration-500 hover:border-violet-400/25 hover:bg-white/[0.03]">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-violet-200/90">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-amber-200/90">
                      {t.projects.soon}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-sm font-semibold text-white">{project.title[lang]}</h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{project.description[lang]}</p>
                  <p className="mt-4 text-[11px] text-slate-500">{t.projects.conceptNote}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>

      <Lightbox
        open={Boolean(openProject)}
        images={openProject ? shotsFor(openProject) : []}
        caption={openProject ? `${openProject.title} — ${openProject.tagline[lang]}` : ''}
        closeLabel={t.education.certClose}
        onClose={() => setOpenProject(null)}
      />
    </Section>
  )
}
