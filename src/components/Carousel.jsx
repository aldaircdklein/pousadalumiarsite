import { useCallback, useEffect, useRef, useState } from 'react'
import { IconChevronLeft, IconChevronRight } from './icons.jsx'
import { Caption, CarouselWrapper, Dots, Next, Prev, Track } from './Carousel.styles.js'

/**
 * Carrossel acessível (substitui o carrossel do Bootstrap).
 * Suporta autoplay, setas, teclado, swipe e dots.
 */
export default function Carousel({
  images = [],
  ratio,
  autoPlay = true,
  interval = 5200,
  label = 'Galeria de imagens',
  captions = []
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)
  const total = images.length

  const go = useCallback(
    (dir) => setIndex((prev) => (prev + dir + total) % total),
    [total]
  )

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined
    const id = setTimeout(() => go(1), interval)
    return () => clearTimeout(id)
  }, [index, autoPlay, paused, interval, go, total])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX
  }

  const onTouchEnd = (e) => {
    if (touchStart.current === null) return
    const delta = e.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 40) go(delta > 0 ? -1 : 1)
    touchStart.current = null
  }

  if (total === 0) return null

  return (
    <CarouselWrapper
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      tabIndex={0}
    >
      <Track $ratio={ratio}>
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={captions[i] || `Foto ${i + 1} de ${total} — Pousada Lumiar`}
            className={i === index ? 'is-active' : ''}
            loading={i === 0 ? 'eager' : 'lazy'}
            decoding="async"
            draggable="false"
            aria-hidden={i !== index}
          />
        ))}
        {captions[index] && <Caption>{captions[index]}</Caption>}
      </Track>

      {total > 1 && (
        <>
          <Prev type="button" onClick={() => go(-1)} aria-label="Imagem anterior">
            <IconChevronLeft />
          </Prev>
          <Next type="button" onClick={() => go(1)} aria-label="Próxima imagem">
            <IconChevronRight />
          </Next>
          <Dots role="tablist" aria-label="Selecionar imagem">
            {images.map((src, i) => (
              <button
                key={`dot-${src}`}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Ir para a imagem ${i + 1}`}
                className={i === index ? 'is-active' : ''}
                onClick={() => setIndex(i)}
              />
            ))}
          </Dots>
        </>
      )}
    </CarouselWrapper>
  )
}
