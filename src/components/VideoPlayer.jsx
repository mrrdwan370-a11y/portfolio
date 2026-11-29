import { useEffect, useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

/**
 * Poster-first video player.
 * Nothing is downloaded until the visitor presses play (preload="none" and no
 * <video> in the DOM before that). The frame is a fixed 16:9 box, so opening a
 * video never shifts the layout. Escape closes it and returns focus.
 */
export default function VideoPlayer({ video, title, size = 'md', className = '', note = true }) {
  const { t } = useLang()
  const [active, setActive] = useState(false)
  const playRef = useRef(null)
  const videoRef = useRef(null)

  const close = () => {
    setActive(false)
    window.requestAnimationFrame(() => playRef.current?.focus())
  }

  useEffect(() => {
    if (!active) return undefined
    // Some browsers ignore autoPlay on a video inserted after load; an explicit
    // play() inside the same user gesture covers that. A rejection is harmless:
    // the native controls are right there.
    videoRef.current?.play?.().catch(() => {})
    const onKey = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  if (!video) return null

  const circle = size === 'sm' ? 'h-10 w-10' : 'h-14 w-14'
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'

  return (
    <div className={className}>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900">
        {active ? (
          <>
            <video
              ref={videoRef}
              className="h-full w-full bg-black"
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              preload="none"
              aria-label={title}
            />
            <button
              type="button"
              onClick={close}
              aria-label={t.videos.close}
              className="absolute end-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink-950/80 text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            ref={playRef}
            type="button"
            onClick={() => setActive(true)}
            aria-label={`${t.videos.play}: ${title}`}
            className="group absolute inset-0 h-full w-full text-start"
          >
            <img
              src={video.poster}
              alt=""
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent"
            />
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
              <span
                className={`grid place-items-center rounded-full border border-white/25 bg-ink-950/65 backdrop-blur transition duration-300 group-hover:border-violet-300/60 group-hover:bg-ink-950/80 ${circle}`}
              >
                <Play className={`${icon} text-white rtl:-scale-x-100`} fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>
      {note ? <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{t.videos.note}</p> : null}
    </div>
  )
}
