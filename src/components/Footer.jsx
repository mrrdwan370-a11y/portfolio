import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const { lang, t } = useLang()
  const year = new Date().getFullYear()

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/[0.06] pt-12">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="ring-gradient grid h-11 w-11 place-items-center rounded-xl p-[1px]">
              <span className="grid h-full w-full place-items-center rounded-[11px] bg-ink-900 font-display text-sm font-bold text-white">
                OR
              </span>
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">{profile.name[lang]}</p>
              <p className="mt-0.5 text-xs text-slate-400">{t.footer.tagline}</p>
            </div>
          </div>
          <SocialLinks compact />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] py-6 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name.en}. {t.footer.rights}
          </p>
          <p className="hidden sm:block">{t.footer.built}</p>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-slate-300 transition hover:border-violet-400/40 hover:text-white"
          >
            {t.a11y.toTop}
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
