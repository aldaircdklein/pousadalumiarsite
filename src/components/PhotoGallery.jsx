import { useCallback, useEffect, useState } from 'react'
import { IconChevronLeft, IconChevronRight, IconClose } from './icons.jsx'
import { CloseBtn, Grid, Lightbox, NavBtn, Tile } from './Gallery.styles.js'

/**
 * Galeria responsiva com lightbox acessível (substitui o modal do Bootstrap).
 * `photos`: [{ src, alt, caption?, wide? }]
 */
export default function PhotoGallery({ photos = [], label = 'Galeria de fotos da Pousada Lumiar' }) {
  const [active, setActive] = useState(null)

  const close = useCallback(() => setActive(null), [])
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [photos.length]
  )

  useEffect(() => {
    if (active === null) return undefined
    document.body.classList.add('is-locked')

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [active, close, step])

  if (!photos.length) return null

  return (
    <>
      <Grid role="list" aria-label={label}>
        {photos.map((photo, i) => (
          <div key={photo.src} role="listitem" style={{ display: 'contents' }}>
            <Tile
              type="button"
              $wide={photo.wide}
              onClick={() => setActive(i)}
              aria-label={`Ampliar foto: ${photo.alt}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
                width="600"
                height="750"
              />
            </Tile>
          </div>
        ))}
      </Grid>

      {active !== null && (
        <Lightbox
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada ${active + 1} de ${photos.length}`}
          onClick={close}
        >
          <CloseBtn type="button" onClick={close} aria-label="Fechar galeria">
            <IconClose />
          </CloseBtn>

          {photos.length > 1 && (
            <>
              <NavBtn
                type="button"
                className="prev"
                aria-label="Foto anterior"
                onClick={(e) => {
                  e.stopPropagation()
                  step(-1)
                }}
              >
                <IconChevronLeft />
              </NavBtn>
              <NavBtn
                type="button"
                className="next"
                aria-label="Próxima foto"
                onClick={(e) => {
                  e.stopPropagation()
                  step(1)
                }}
              >
                <IconChevronRight />
              </NavBtn>
            </>
          )}

          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[active].src} alt={photos[active].alt} />
            <figcaption>
              {photos[active].caption || photos[active].alt} — {active + 1}/{photos.length}
            </figcaption>
          </figure>
        </Lightbox>
      )}
    </>
  )
}
