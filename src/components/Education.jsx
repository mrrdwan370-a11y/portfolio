import { useState } from 'react'
import { Award, CalendarDays, Clock, GraduationCap, MapPin } from 'lucide-react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { certificates } from '../data/certificates'
import Lightbox from './ui/Lightbox'

export default function Education() {
  const { lang, t } = useLang()
  const [openCertificate, setOpenCertificate] = useState(null)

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
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-violet-200">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-base font-semibold text-white">{t.education.certTitle}</h3>
            </div>

            <ul className="mt-5 space-y-4">
              {certificates.map((certificate) => (
                <li key={certificate.id}>
                  <article className="glass rounded-3xl p-5 sm:p-6">
                    <div className="flex gap-4 sm:gap-5">
                      <button
                        type="button"
                        onClick={() => setOpenCertificate(certificate)}
                        aria-label={`${t.education.certView}: ${certificate.title[lang]}`}
                        className="group relative w-20 shrink-0 self-start overflow-hidden rounded-lg border border-white/12 bg-white/5 sm:w-24"
                      >
                        <img
                          src={certificate.thumb}
                          alt={certificate.imageAlt[lang]}
                          width="400"
                          height="562"
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full transition duration-500 group-hover:scale-[1.04]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 ring-1 ring-inset ring-white/10 transition group-hover:ring-violet-300/40"
                        />
                      </button>

                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/20 bg-violet-300/[0.08] px-2.5 py-1 text-[10px] font-medium text-violet-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" aria-hidden="true" />
                          {certificate.kind[lang]}
                        </span>

                        <h4 className="mt-3 font-display text-base font-semibold leading-snug text-white">
                          {certificate.title[lang]}
                        </h4>

                        <p className="mt-1.5 text-[13px] text-violet-200/80">
                          {certificate.provider} · {certificate.programme[lang]}
                        </p>

                        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                            <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{certificate.dates[lang]}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              {certificate.hours} {certificate.hoursLabel[lang]}
                            </span>
                          </span>
                        </div>

                        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500">{certificate.note[lang]}</p>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-6 text-[11px] text-slate-500">{t.education.certNote}</p>
          </div>
        </Reveal>
      </div>

      <Lightbox
        open={Boolean(openCertificate)}
        images={
          openCertificate
            ? [{ src: openCertificate.image, alt: openCertificate.imageAlt[lang], label: null }]
            : []
        }
        caption={
          openCertificate
            ? `${openCertificate.title[lang]} — ${openCertificate.provider}, ${openCertificate.programme[lang]}`
            : ''
        }
        closeLabel={t.education.certClose}
        onClose={() => setOpenCertificate(null)}
      />
    </Section>
  )
}
