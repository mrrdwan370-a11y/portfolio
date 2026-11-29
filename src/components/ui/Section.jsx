import Reveal from './Reveal'

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = '',
  headerClassName = '',
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-nav relative py-20 sm:py-24 lg:py-28 ${className}`}
    >
      <div className="container-page">
        <Reveal className={`max-w-2xl ${headerClassName}`}>
          {eyebrow ? (
            <p className="eyebrow">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-violet-400/70 to-transparent rtl:rotate-180"
              />
              {eyebrow}
            </p>
          ) : null}
          <h2 id={`${id}-title`} className="section-title balance mt-4">
            {title}
          </h2>
          {subtitle ? <p className="mt-4 text-base leading-relaxed text-slate-400">{subtitle}</p> : null}
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
