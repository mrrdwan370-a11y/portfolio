import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/**
 * Full-size view for document and product images. Escape and a click on the
 * backdrop both close it, focus moves to the close button on open and back to
 * the trigger on close, the page behind does not scroll, and an arrow-key or
 * button gallery steps through more than one image.
 */
export default function Lightbox({ open, images, caption, closeLabel, onClose }) {
  const closeRef = useRef(null)
  const [index, setIndex] = useState(0)
  const count = images ? images.length : 0

  const step = useCallback(
    (delta) => {
      if (count < 2) return
      setIndex((current) => (current + delta + count) % count)
    },
    [count],
  )

  useEffect(() => {
    if (open) setIndex(0)
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      if (previous && previous.focus) previous.focus()
    }
  }, [open, onClose, step])

  if (!open || count === 0) return null

  const current = images[Math.min(index, count - 1)]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/92 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute end-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-ink-950/80 text-white/80 transition hover:border-white/50 hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              step(-1)
            }}
            aria-label="Previous image"
            className="absolute start-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink-950/80 text-white/80 transition hover:border-white/50 hover:text-white sm:start-6"
          >
            <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              step(1)
            }}
            aria-label="Next image"
            className="absolute end-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-ink-950/80 text-white/80 transition hover:border-white/50 hover:text-white sm:end-6"
          >
            <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </>
      ) : null}

      <figure onClick={(event) => event.stopPropagation()} className="max-h-full">
        <img
          src={current.src}
          alt={current.alt}
          className="mx-auto max-h-[80vh] w-auto rounded-xl border border-white/10 shadow-2xl"
        />
        <figcaption className="mx-auto mt-3 max-w-lg text-center text-[11px] leading-relaxed text-slate-400">
          {current.label ? <span className="text-slate-300">{current.label}</span> : null}
          {current.label && caption ? ' — ' : null}
          {caption}
          {count > 1 ? (
            <span dir="ltr" className="ms-2 inline-block tabular-nums text-slate-500">
              {index + 1} / {count}
            </span>
          ) : null}
        </figcaption>
      </figure>
    </div>
  )
}
