import { useEffect } from 'react'

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)

    // Stop the page behind from scrolling while the image is open
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div
      className="lightbox"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
    >
      {/* Clicks inside the frame do not close the lightbox */}
      <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
        <img className="lightbox__img" src={image.src} alt={image.alt} />
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close image"
          autoFocus
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            aria-hidden="true"
          >
            <path d="M5 5l14 14" />
            <path d="M19 5L5 19" />
          </svg>
        </button>
      </div>
    </div>
  )
}