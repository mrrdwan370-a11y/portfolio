import { Award, GraduationCap, MapPin } from 'lucide-react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n/LanguageContext'

export default function Education() {
  const { t } = useLang()

  return (
    <Section id="education" eyebrow={t.education.eyebrow} title={t.education.title}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-y-1 start-0 w-px bg-gradient-to-b from-violet-400/60 via-white/15 to-transparent"
            />
            <ol className="space-y-6 ps-7" aria-label={t.education.timelineLabel}>
            <li className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-[1.68rem] top-7 h-3.5 w-3.5 rounded-full bg-violet-400 ring-4 ring-violet-500/15"
              />
              <div className="glass rounded-3xl p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    {t.education.status}
                  </span>
                </div>
                <h3 className="mt-4 flex items-start gap-2 font-display text-lg font-semibold leading-snug text-white">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" aria-hidden="true" />
                  {t.education.degree}
                </h3>
                <p className="mt-2 text-sm text-violet-200/80">{t.education.program}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.education.school}
                </p>
              </div>
            </li>
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col rounded-3xl border border-dashed border-white/[0.12] bg-white/[0.015] p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-violet-200/90">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-semibold text-white">{t.education.certTitle}</h3>
            </div>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-slate-400">{t.education.certEmpty}</p>
            <p className="mt-auto pt-6 text-[11px] text-slate-500">{t.education.certNote}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
