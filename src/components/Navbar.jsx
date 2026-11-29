import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import SocialLinks from './SocialLinks'

export default function Navbar() {
  const { lang, t, toggle } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'projects', label: t.nav.projects },
    { id: 'education', label: t.nav.education },
    { id: 'contact', label: t.nav.contact },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-all duration-500 sm:px-6 ${
          scrolled
            ? 'mt-3 rounded-2xl border border-white/[0.08] bg-ink-900/85 py-2.5 shadow-card backdrop-blur-xl sm:mx-6'
            : 'border border-transparent py-4'
        }`}
      >
        <a href="#home" className="group flex items-center gap-3" aria-label={profile.name[lang]}>
          <span className="ring-gradient relative grid h-10 w-10 place-items-center rounded-xl p-[1px]">
            <span className="grid h-full w-full place-items-center rounded-[11px] bg-ink-900 font-display text-[13px] font-bold tracking-wide text-white">
              OR
            </span>
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-sm font-semibold text-white">{profile.name[lang]}</span>
            <span className="block text-[11px] text-slate-400">
              {lang === 'ar' ? 'مهندس ذكاء اصطناعي' : 'AI Engineer'}
            </span>
          </span>
        </a>

        <nav aria-label={t.a11y.mainNav} className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="group relative rounded-full px-3.5 py-2 text-[13px] text-slate-300 transition hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-3.5 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-violet-400/0 via-violet-300 to-cyan-300/0 transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={t.a11y.langToggle}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-slate-200 transition hover:border-violet-400/40 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === 'ar' ? 'EN' : 'العربية'}
          </button>

          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 text-xs sm:inline-flex">
            {t.nav.cta}
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 top-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="absolute inset-0 bg-ink-950/95 backdrop-blur-xl"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              aria-label={t.a11y.mainNav}
              className="relative flex h-full flex-col justify-center gap-1 px-8 pt-20"
              initial="hidden"
              animate="show"
              exit="hidden"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
              }}
            >
              {links.map((link) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 14 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/5 py-4 font-display text-2xl font-semibold text-white/90 transition hover:text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="mt-8 flex items-center justify-between gap-4"
              >
                <SocialLinks compact />
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary !px-5 !py-2.5 text-xs"
                >
                  {t.nav.cta}
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
