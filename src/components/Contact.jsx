import { useState } from 'react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Loader2, Send } from 'lucide-react'
import Section from './ui/Section'
import Reveal from './ui/Reveal'
import { profile } from '../data/profile'
import { WEB3FORMS_ACCESS_KEY, WEB3FORMS_ENDPOINT } from '../data/contact'
import { useLang } from '../i18n/LanguageContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Contact() {
  const { t } = useLang()
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  // idle -> sending -> success | error
  const [status, setStatus] = useState('idle')
  // Hidden from people, filled only by bots.
  const [honeypot, setHoneypot] = useState('')

  const channels = [
    {
      href: `mailto:${profile.email}`,
      Icon: Mail,
      label: t.contact.emailLabel,
      value: t.contact.emailValue,
      external: false,
    },
    {
      href: profile.linkedin,
      Icon: Linkedin,
      label: t.contact.linkedinLabel,
      value: t.contact.linkedinValue,
      external: true,
    },
    {
      href: profile.github,
      Icon: Github,
      label: t.contact.githubLabel,
      value: t.contact.githubValue,
      external: true,
    },
  ]

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = t.contact.errRequired
    if (!values.email.trim()) next.email = t.contact.errRequired
    else if (!EMAIL_RE.test(values.email.trim())) next.email = t.contact.errEmail
    if (!values.message.trim()) next.message = t.contact.errRequired
    else if (values.message.trim().length < 10) next.message = t.contact.errShort
    return next
  }

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = document.querySelector('[aria-invalid="true"]')
      if (first) first.focus()
      return
    }
    // A real person never fills the hidden field; drop bots without a request.
    if (honeypot.trim() !== '') return

    setStatus('sending')
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio message — ${values.name.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          message: values.message.trim(),
          botcheck: '',
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok && data.success) {
        setStatus('success')
        setValues({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white transition placeholder:text-slate-500 focus:bg-white/[0.05] focus:outline-none ${
      errors[field] ? 'border-rose-400/60' : 'border-white/10 focus:border-violet-400/50'
    }`

  return (
    <Section id="contact" eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="space-y-3">
            {channels.map(({ href, Icon, label, value, external }, index) => (
              <Reveal key={label} delay={index * 0.06}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-violet-400/30 hover:bg-white/[0.045]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-violet-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-500">{label}</span>
                    <span className="mt-0.5 block truncate text-sm text-slate-200" dir="ltr">
                      {value}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-violet-200 rtl:-scale-x-100"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <p className="mt-6 text-xs leading-relaxed text-slate-500">{t.contact.direct}</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-1 inline-block font-display text-sm text-violet-200 underline decoration-violet-300/30 underline-offset-4 transition hover:text-white"
              dir="ltr"
            >
              {profile.email}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-base font-semibold text-white">{t.contact.formTitle}</h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs text-slate-400">
                  {t.contact.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={onChange}
                  placeholder={t.contact.namePh}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  className={fieldClass('name')}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-[11px] text-rose-300">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs text-slate-400">
                  {t.contact.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  value={values.email}
                  onChange={onChange}
                  placeholder={t.contact.emailPh}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={fieldClass('email')}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-[11px] text-rose-300">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-xs text-slate-400">
                {t.contact.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={onChange}
                placeholder={t.contact.messagePh}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`${fieldClass('message')} resize-none`}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-[11px] text-rose-300">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {/* Honeypot: hidden from people and screen readers, filled only by bots. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company-website">Company website</label>
              <input
                id="company-website"
                name="company-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                )}
                {status === 'sending' ? t.contact.sending : t.contact.send}
              </button>
            </div>

            {status === 'success' ? (
              <div
                role="status"
                className="mt-4 rounded-xl border border-emerald-300/20 bg-emerald-300/[0.06] p-3.5 text-[12px] leading-relaxed text-emerald-100"
              >
                <p className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.contact.successTitle}
                </p>
                <p className="mt-1 text-emerald-100/80">{t.contact.successBody}</p>
              </div>
            ) : null}

            {status === 'error' ? (
              <div
                role="alert"
                className="mt-4 rounded-xl border border-rose-300/25 bg-rose-300/[0.06] p-3.5 text-[12px] leading-relaxed text-rose-100"
              >
                <p className="flex items-center gap-1.5 font-medium">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.contact.errorTitle}
                </p>
                <p className="mt-1 text-rose-100/80">
                  {t.contact.errorBody}{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline decoration-rose-200/40 underline-offset-4"
                    dir="ltr"
                  >
                    {profile.email}
                  </a>
                </p>
              </div>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  )
}
