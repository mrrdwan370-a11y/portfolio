import { useEffect, useRef, useState } from 'react'
import { Loader2, Play, X } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'

/**
 * Poster-first video player.
 *
 * Nothing is downloaded until the visitor presses play: the <video> element is
 * mounted with preload="none", so the browser fetches nothing until play() is
 * called. The element is always in the DOM (not inserted on click) because
 * iOS Safari, Android Chrome and in-app browsers only allow play() from inside
 * the user gesture - mounting on click and calling play() from an effect is
 * exactly what they block.
 *
 * The poster is a real link to the mp4, so if playback cannot start for any
 * reason (blocked autoplay, unsupported codec, a WebView that refuses inline
 * video) the file still opens in a new tab instead of doing nothing.
 *
 * The frame is a fixed 16:9 box, so opening a video never shifts the layout.
 * Escape closes it and returns focus to the poster.
 */
export default function VideoPlayer({ video, title, size = 'md', className = '', note = true }) {
  const { t } = useLang()
  const [active, setActive] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const playRef = useRef(null)
  const videoRef = useRef(null)
  const failTimer = useRef(null)

  const clearFailTimer = () => {
    if (failTimer.current) {
      window.clearTimeout(failTimer.current)
      failTimer.current = null
    }
  }

  const close = () => {
    clearFailTimer()
    const el = videoRef.current
    if (el) {
      el.pause()
      try {
        el.currentTime = 0
      } catch {
        /* seeking before metadata is loaded throws on some browsers */
      }
    }
    setActive(false)
    setPlaying(false)
    window.requestAnimationFrame(() => playRef.current?.focus())
  }

  useEffect(() => () => clearFailTimer(), [])

  useEffect(() => {
    if (!active) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  if (!video) return null

  const openInNewTab = () => {
    const win = window.open(video.src, '_blank', 'noopener')
    if (!win) setFailed(true)
  }

  // Runs inside the click, so the browser still counts it as a user gesture.
  const start = (event) => {
    event.preventDefault()
    setActive(true)
    setFailed(false)
    const el = videoRef.current
    if (!el) {
      openInNewTab()
      return
    }
    let attempt
    try {
      attempt = el.play()
    } catch {
      attempt = null
    }
    if (attempt && typeof attempt.then === 'function') {
      attempt.catch(() => {
        // Autoplay policies, a WebView without inline video, a codec the device
        // cannot decode: hand the file to the browser instead of doing nothing.
        setFailed(true)
        window.open(video.src, '_blank', 'noopener')
      })
    }
    clearFailTimer()
    // If nothing has started after 15s (very slow connection or a silent stall)
    // offer the direct file as well.
    failTimer.current = window.setTimeout(() => {
      const node = videoRef.current
      if (node && node.paused) setFailed(true)
    }, 15000)
  }

  const circle = size === 'sm' ? 'h-10 w-10' : 'h-14 w-14'
  const icon = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'

  return (
    <div className={className}>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900">
        <video
          ref={videoRef}
          className={`h-full w-full bg-black ${playing ? '' : 'pointer-events-none opacity-0'}`}
          src={video.src}
          controls
          playsInline
          preload="none"
          aria-label={title}
          onPlaying={() => {
            clearFailTimer()
            setPlaying(true)
          }}
          onError={() => setFailed(true)}
        />

        {!playing ? (
          <a
            ref={playRef}
            href={video.src}
            target="_blank"
            rel="noopener noreferrer"
            onClick={start}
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
                {active && !failed ? (
                  <Loader2 className={`${icon} animate-spin text-white`} aria-hidden="true" />
                ) : (
                  <Play className={`${icon} text-white rtl:-scale-x-100`} fill="currentColor" aria-hidden="true" />
                )}
              </span>
            </span>
          </a>
        ) : null}

        {active ? (
          <button
            type="button"
            onClick={close}
            aria-label={t.videos.close}
            className="absolute end-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink-950/80 text-white/80 transition hover:border-white/40 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {failed ? (
        <p className="mt-2 text-[11px] leading-relaxed text-amber-200/90">
          <a
            href={video.src}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-amber-300/40 underline-offset-4"
          >
            {t.videos.openDirect}
          </a>
        </p>
      ) : null}

      {note ? <p className="mt-2 text-[11px] leading-relaxed text-slate-500">{t.videos.note}</p> : null}
    </div>
  )
}
