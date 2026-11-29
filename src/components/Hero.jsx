import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, FileText, Mail, Sparkles } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { asset, profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Hero() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [cvNotice, setCvNotice] = useState(false)

  useEffect(() => {
    if (reduce) return undefined
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % t.hero.roles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [reduce, t.hero.roles.length])

  useEffect(() => {
    if (!cvNotice) return undefined
    const timer = window.setTimeout(() => setCvNotice(false), 6000)
    return () => window.clearTimeout(timer)
  }, [cvNotice])

  // cvUrl is keyed by language; fall back to the "not uploaded yet" notice only
  // if a language has no file.
  const cvUrl = typeof profile.cvUrl === 'string' ? profile.cvUrl : profile.cvUrl?.[lang]
  const cvFileName = profile.cvFileName?.[lang] ?? 'Omar-Radwan-CV.pdf'

  const onCvClick = () => {
    if (cvUrl) {
      window.open(cvUrl, '_blank', 'noopener')
      return
    }
    setCvNotice(true)
  }

  return (
    <section id="home" className="relative pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] text-slate-300 sm:text-xs"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-violet-300" />
              </span>
              {t.hero.badge}
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-[3.1rem] font-bold leading-[0.94] tracking-tight sm:text-6xl lg:text-[4.6rem]"
            >
              <span className="block text-white">{t.hero.firstName}</span>
              <span className="text-gradient block">{t.hero.lastName}</span>
            </motion.h1>

            <div className="mt-5 flex h-9 items-center gap-2.5 overflow-hidden" aria-live="polite">
              <Sparkles className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={t.hero.roles[roleIndex]}
                  initial={reduce ? false : { y: 18, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? undefined : { y: -18, opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-lg font-medium text-white/90 sm:text-xl"
                >
                  {t.hero.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
            >
              {t.hero.intro}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-primary">
                {t.hero.ctaProjects}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>
              {cvUrl ? (
                <a href={cvUrl} download={cvFileName} className="btn-ghost">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  {t.hero.ctaCv}
                </a>
              ) : (
                <button type="button" onClick={onCvClick} className="btn-ghost">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  {t.hero.ctaCv}
                </button>
              )}
              <a href="#contact" className="btn-quiet">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t.hero.ctaContact}
              </a>
            </motion.div>

            <AnimatePresence>
              {cvNotice ? (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 max-w-md text-xs leading-relaxed text-amber-200/90"
                >
                  {t.hero.cvNote}{' '}
                  <a className="underline decoration-amber-300/40 underline-offset-4" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </motion.p>
              ) : null}
            </AnimatePresence>

            <div className="mt-9 flex items-center gap-4">
              <SocialLinks />
              <span className="hidden h-px flex-1 bg-gradient-to-r from-white/10 to-transparent sm:block" aria-hidden="true" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[340px] sm:max-w-sm lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.6rem] bg-gradient-to-tr from-violet-600/25 via-indigo-500/10 to-cyan-400/20 blur-2xl"
              />
              <div className="ring-gradient relative rounded-[2rem] p-[1.5px] shadow-glow">
                <div className="relative overflow-hidden rounded-[1.9rem] bg-ink-900">
                  <img
                    src={asset('img/omar.jpg')}
                    alt={t.hero.portraitAlt}
                    width="880"
                    height="1100"
                    fetchPriority="high"
                    className="aspect-[4/5] w-full object-cover object-[50%_14%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-transparent"
                  />
                  <div className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-white">{profile.name[lang]}</p>
                      <p className="truncate text-[11px] text-slate-300">
                        {lang === 'ar' ? 'مهندس ذكاء اصطناعي · باك-إند بايثون' : 'AI Engineer · Python Backend'}
                      </p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10">
                      <Sparkles className="h-4 w-4 text-violet-200" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="glass absolute -top-4 -start-4 hidden animate-floaty rounded-2xl px-3 py-2 text-[11px] text-slate-200 sm:block">
                Python
              </div>
              <div className="glass absolute top-1/3 -end-5 hidden animate-floaty rounded-2xl px-3 py-2 text-[11px] text-slate-200 [animation-delay:1.6s] sm:block">
                Django
              </div>
              <div className="glass absolute -bottom-5 start-10 hidden animate-floaty rounded-2xl px-3 py-2 text-[11px] text-slate-200 [animation-delay:3.2s] sm:block">
                AI
              </div>
            </motion.div>
          </div>
        </div>

        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-16 grid grid-cols-3 gap-3 sm:gap-4 lg:mt-20"
        >
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="glass-soft rounded-2xl px-3 py-4 text-center sm:px-6 sm:py-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-xl font-bold text-white sm:text-2xl">{stat.value}</span>
                <span className="mt-1 block text-[11px] text-slate-400 sm:text-xs">{stat.label}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
