import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Card,
  CardBody,
  CardMedia,
  CloseBtn,
  Dialog,
  DialogBar,
  DialogBody,
  DialogStage,
  EmptyState,
  FilterRow,
  FilterTab,
  Grid,
  PlayBadge,
  PlayerBox,
  Thumb,
  VideoMeta,
  YouTubeLink
} from './VideoLibrary.styles.js'
import { IconArrowRight, IconClose, IconPlay, IconYouTube } from './icons.jsx'

/**
 * Biblioteca de vídeos do YouTube com carregamento sob demanda.
 *
 * Nenhum iframe é montado até o usuário pedir para assistir — o card exibe
 * apenas a miniatura (`i.ytimg.com`), o que mantém a página rápida e evita
 * cookies do YouTube antes do consentimento (LGPD).
 *
 * `videos`: [{ id, title, description, tag, category, duration? }]
 */
export default function VideoLibrary({
  videos = [],
  categories = [],
  label = 'Vídeos da Pousada Lumiar',
  columns = 3
}) {
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const [playing, setPlaying] = useState({})
  const openerRef = useRef(null)
  const dialogRef = useRef(null)

  const visible = filter === 'all' ? videos : videos.filter((v) => v.category === filter)
  const current = active === null ? null : videos[active]

  const close = useCallback(() => {
    setActive(null)
    window.requestAnimationFrame(() => openerRef.current?.focus())
  }, [])

  const open = useCallback(
    (video) => {
      const index = videos.findIndex((item) => item.id === video.id)
      openerRef.current = document.activeElement
      setActive(index)
    },
    [videos]
  )

  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + videos.length) % videos.length)),
    [videos.length]
  )

  useEffect(() => {
    if (active === null) return undefined

    document.body.classList.add('is-locked')

    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Tab') {
        // Focus trap simples dentro do diálogo
        const focusables = dialogRef.current?.querySelectorAll(
          'button, a[href], iframe, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusables?.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKey)
    window.requestAnimationFrame(() => dialogRef.current?.focus())

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
    }
  }, [active, close, step])

  if (!videos.length) return null

  return (
    <>
      {categories.length > 1 && (
        <FilterRow role="tablist" aria-label="Filtrar vídeos por tema">
          <FilterTab
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            $active={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            Todos <span>{videos.length}</span>
          </FilterTab>
          {categories.map((cat) => {
            const total = videos.filter((v) => v.category === cat.id).length
            if (!total) return null
            return (
              <FilterTab
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={filter === cat.id}
                $active={filter === cat.id}
                onClick={() => setFilter(cat.id)}
              >
                {cat.label} <span>{total}</span>
              </FilterTab>
            )
          })}
        </FilterRow>
      )}

      {visible.length === 0 ? (
        <EmptyState>Nenhum vídeo neste tema por enquanto.</EmptyState>
      ) : (
        <Grid $columns={columns} aria-label={label}>
          {visible.map((video) => (
            <Card key={video.id}>
              <CardMedia
                type="button"
                onClick={() => open(video)}
                aria-label={`Assistir: ${video.title}`}
              >
                <Thumb
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width="480"
                  height="360"
                />
                <PlayBadge aria-hidden="true">
                  <IconPlay size={18} />
                </PlayBadge>
                {video.duration && <VideoMeta>{video.duration}</VideoMeta>}
              </CardMedia>

              <CardBody>
                {video.tag && <span className="tag">{video.tag}</span>}
                <h3>{video.title}</h3>
                <p>{video.description}</p>
                <YouTubeLink
                  href={`https://www.youtube.com/watch?v=${video.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir "${video.title}" no YouTube em nova aba`}
                >
                  <IconYouTube size={15} /> YouTube
                </YouTubeLink>
              </CardBody>
            </Card>
          ))}
        </Grid>
      )}

      {current && (
        <Dialog
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Vídeo: ${current.title}`}
          tabIndex={-1}
          onClick={close}
        >
          <DialogBody onClick={(e) => e.stopPropagation()}>
            <DialogBar>
              <div>
                <strong>{current.title}</strong>
                <span>{current.description}</span>
              </div>
              <CloseBtn type="button" onClick={close} aria-label="Fechar vídeo">
                <IconClose />
              </CloseBtn>
            </DialogBar>

            <DialogStage>
              <PlayerBox>
                {playing[current.id] ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${current.id}?autoplay=1&rel=0&modestbranding=1`}
                    title={current.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    className="poster"
                    onClick={() => setPlaying((prev) => ({ ...prev, [current.id]: true }))}
                    aria-label={`Carregar e assistir ${current.title} (envia dados ao YouTube)`}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`}
                      alt=""
                      width="480"
                      height="360"
                    />
                    <span className="hint">
                      <IconPlay size={16} /> Carregar vídeo do YouTube
                    </span>
                  </button>
                )}
              </PlayerBox>
            </DialogStage>

            {videos.length > 1 && (
              <DialogBar $footer>
                <button type="button" onClick={() => step(-1)}>
                  Anterior
                </button>
                <span>
                  {(active ?? 0) + 1} / {videos.length}
                </span>
                <button type="button" onClick={() => step(1)}>
                  Próximo <IconArrowRight size={15} />
                </button>
              </DialogBar>
            )}
          </DialogBody>
        </Dialog>
      )}
    </>
  )
}
