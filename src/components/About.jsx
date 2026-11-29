import { CheckCircle2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLang()
  const facts = t.about.facts

  const rows = [
    { label: facts.locationLabel, value: facts.location },
    { label: facts.fieldLabel, value: facts.field },
    { label: facts.focusLabel, value: facts.focusValue },
  ]

  return (
    <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-[15px] leading-[1.9] text-slate-300 sm:text-base">{t.about.p1}</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-slate-400 sm:text-base">{t.about.p2}</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-8">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">
              {t.about.focusTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {t.about.focus.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-300/90" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="lg:col-span-5">
          <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-7">
            <div
              aria-hidden="true"
              className="absolute -end-16 -top-16 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
            />
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-violet-200/80">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.badge.split('·')[0].trim()}
            </div>

            <dl className="mt-5 space-y-4">
              {rows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0">
                  <dt className="text-xs text-slate-500">{row.label}</dt>
                  <dd className="text-end text-sm font-medium text-slate-100">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-violet-200">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] uppercase tracking-[0.16em]">{facts.educationLabel}</span>
              </div>
              <p className="mt-2 font-display text-sm font-semibold text-white">{t.education.degree}</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t.education.school}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
