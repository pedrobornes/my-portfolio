import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import styles from './ScreenshotGallery.module.css'

const IMG_WIDTH = 540
const IMG_HEIGHT = 1059

function Lightbox({ image, alt, onClose }) {
  const { t } = useTranslation()
  const closeRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'Tab') {
        // El único elemento enfocable es el botón de cerrar
        event.preventDefault()
        closeRef.current?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className={styles.lightboxClose}
        aria-label={t('projects.gallery.close')}
        onClick={onClose}
      >
        <span aria-hidden="true">&times;</span>
      </button>
      <img
        src={image.src}
        alt={alt}
        width={IMG_WIDTH}
        height={IMG_HEIGHT}
        className={styles.lightboxImage}
        onClick={(event) => event.stopPropagation()}
      />
    </div>,
    document.body,
  )
}

function ScreenshotGallery({ images, label }) {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState(null)
  const close = useCallback(() => setActiveIndex(null), [])

  const active = activeIndex === null ? null : images[activeIndex]

  return (
    <>
      <div className={styles.gallery} role="group" aria-label={label}>
        {images.map((image, index) => {
          const alt = t(image.altKey)
          return (
            <button
              key={image.src}
              type="button"
              className={styles.item}
              aria-haspopup="dialog"
              aria-label={`${t('projects.gallery.enlarge')}: ${alt}`}
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={image.src}
                alt={alt}
                width={IMG_WIDTH}
                height={IMG_HEIGHT}
                loading="lazy"
                decoding="async"
                className={styles.image}
              />
            </button>
          )
        })}
      </div>
      {active && (
        <Lightbox image={active} alt={t(active.altKey)} onClose={close} />
      )}
    </>
  )
}

export default ScreenshotGallery
