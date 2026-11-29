import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

/**
 * Full-size view for a document image. Escape and a click on the backdrop both
 * close it, focus moves to the close button on open and back to the trigger on
 * close, and the page behind does not scroll while it is open.
 */
export default function Lightbox({ open, src, alt, caption, closeLabel, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      if (previous && previous.focus) previous.focus()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/92 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-ink-950/80 text-white/80 transition hover:border-white/50 hover:text-white"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      <figure onClick={(event) => event.stopPropagation()} className="max-h-full">
        <img
          src={src}
          alt={alt}
          className="mx-auto max-h-[82vh] w-auto rounded-xl border border-white/10 shadow-2xl"
        />
        {caption ? (
          <figcaption className="mx-auto mt-3 max-w-lg text-center text-[11px] leading-relaxed text-slate-400">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    </div>
  )
}
