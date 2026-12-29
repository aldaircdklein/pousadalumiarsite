import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Counter,
  CounterRow,
  DrawerClose,
  DrawerHead,
  DrawerNote,
  DrawerPanel,
  DrawerScrim,
  Field,
  FieldLabel,
  Form,
  FormError,
  FormSuccess,
  LoadMoreButton,
  LoadMoreWrap,
  ReviewCard,
  ReviewComment,
  ReviewHead,
  ReviewMeta,
  ReviewName,
  ReviewsActions,
  ReviewsEmpty,
  ReviewsGrid,
  StarButton,
  StarHint,
  StarPicker,
  StarsRow,
  SubmitButton,
  SummaryCard,
  SummaryCount,
  SummaryScore,
  TextArea,
  TextInput,
  ReviewTrigger
} from './Reviews.styles.js'
import { IconArrowRight, IconClose, IconStar } from './icons.jsx'
import {
  REVIEW_COMMENT_MAX,
  REVIEWS_PAGE_SIZE,
  fetchReviews,
  summarizeReviews,
  submitReview
} from '../services/reviews.js'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])'

const DATE_FMT = new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' })

const starsRound = (n) => Math.round(Number(n) || 0)

/** Linha de 5 estrelas (preenchidas conforme a nota). */
function Stars({ value = 5, size = 15, label }) {
  const filled = starsRound(value)
  return (
    <StarsRow role="img" aria-label={label || `${filled} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ display: 'inline-flex', color: i < filled ? '#c8a96a' : '#ebe3d5' }}
        >
          <IconStar size={size} />
        </span>
      ))}
    </StarsRow>
  )
}

/** Converte createdAt (Timestamp do Firestore / Date) para Date. */
const toDate = (value) => {
  if (!value) return null
  if (typeof value.toDate === 'function') return value.toDate()
  if (value instanceof Date) return value
  if (typeof value === 'number') return new Date(value)
  return null
}

/**
 * Seção de avaliações dos hóspedes (Firestore).
 * - Resumo com média de estrelas e total no topo.
 * - Comentários ordenados da maior para a menor nota (5 → 1).
 * - 5 comentários pré-exibidos + botão "Ver mais".
 * - Botão "Avaliar" abre uma gaveta lateral com o formulário.
 */
export default function Reviews({ onSummary }) {
  const [all, setAll] = useState([])
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PAGE_SIZE)
  const [summary, setSummary] = useState({ count: 0, average: 0 })
  const [loadingList, setLoadingList] = useState(true)
  const [listError, setListError] = useState('')

  const [drawerOpen, setDrawerOpen] = useState(false)

  const loadInitial = useCallback(async () => {
    setLoadingList(true)
    setListError('')
    try {
      const rows = await fetchReviews()
      const sum = summarizeReviews(rows)
      setAll(rows)
      setVisibleCount(REVIEWS_PAGE_SIZE)
      setSummary(sum)
      onSummary?.(sum)
    } catch (error) {
      setListError('Não foi possível carregar as avaliações agora. Tente novamente em instantes.')
      // eslint-disable-next-line no-console
      console.error('[Reviews] erro ao carregar avaliações:', error)
    } finally {
      setLoadingList(false)
    }
  }, [onSummary])

  useEffect(() => {
    loadInitial()
  }, [loadInitial])

  const items = all.slice(0, visibleCount)
  const hasMore = all.length > visibleCount

  const loadMore = () => {
    setVisibleCount((count) => count + REVIEWS_PAGE_SIZE)
  }

  return (
    <>
      {loadingList ? (
        <ReviewsEmpty>Carregando avaliações…</ReviewsEmpty>
      ) : listError ? (
        <ReviewsEmpty>{listError}</ReviewsEmpty>
      ) : (
        <>
          <SummaryCard>
            <SummaryScore>
              <strong>{summary.average ? summary.average.toFixed(1) : '—'}</strong>
              <span>/ 5</span>
            </SummaryScore>
            <Stars
              value={starsRound(summary.average)}
              size={20}
              label={`Média de ${summary.average.toFixed(1)} de 5 estrelas`}
            />
            <SummaryCount>
              {summary.count === 0
                ? 'Seja o primeiro a avaliar a Pousada Lumiar'
                : `${summary.count} ${
                    summary.count === 1 ? 'avaliação de hóspedes' : 'avaliações de hóspedes'
                  }`}
            </SummaryCount>
          </SummaryCard>

          {items.length === 0 ? (
            <ReviewsEmpty>
              Ainda não há comentários publicados. Conte como foi a sua experiência na Pousada
              Lumiar!
            </ReviewsEmpty>
          ) : (
            <ReviewsGrid>
              {items.map((review) => (
                <ReviewCard key={review.id}>
                  <ReviewHead>
                    <ReviewName>{review.nome}</ReviewName>
                    <Stars value={review.estrelas} label={`${review.estrelas} de 5 estrelas`} />
                  </ReviewHead>
                  {review.comentario ? (
                    <ReviewComment>{review.comentario}</ReviewComment>
                  ) : (
                    <ReviewComment style={{ color: '#7c8a83', fontStyle: 'italic' }}>
                      Hospedagem avaliada com {review.estrelas} estrela
                      {review.estrelas > 1 ? 's' : ''}.
                    </ReviewComment>
                  )}
                  {toDate(review.createdAt) && (
                    <ReviewMeta>{DATE_FMT.format(toDate(review.createdAt))}</ReviewMeta>
                  )}
                </ReviewCard>
              ))}
            </ReviewsGrid>
          )}

          {hasMore && (
            <LoadMoreWrap>
              <LoadMoreButton type="button" onClick={loadMore}>
                Ver mais avaliações
                <IconArrowRight size={16} />
              </LoadMoreButton>
            </LoadMoreWrap>
          )}
        </>
      )}

      <ReviewsActions>
        <ReviewTrigger type="button" onClick={() => setDrawerOpen(true)}>
          <IconStar size={16} /> Avaliar a pousada
        </ReviewTrigger>
      </ReviewsActions>

      <ReviewDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onSubmitted={loadInitial} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Gaveta lateral com o formulário de avaliação                        */
/* ------------------------------------------------------------------ */

function ReviewDrawer({ open, onClose, onSubmitted }) {
  const [nome, setNome] = useState('')
  const [estrelas, setEstrelas] = useState(0)
  const [hovered, setHovered] = useState(0)
  const [comentario, setComentario] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const panelRef = useRef(null)
  const closeRef = useRef(null)

  // Trava scroll, fecha no Esc e mantém o foco dentro da gaveta.
  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    document.body.classList.add('is-locked')
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE))
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('is-locked')
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open, onClose])

  const reset = () => {
    setNome('')
    setEstrelas(0)
    setHovered(0)
    setComentario('')
    setError('')
    setSuccess(false)
    setSending(false)
  }

  const handleClose = () => {
    if (sending) return
    onClose()
    window.setTimeout(reset, 340)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (nome.trim().length < 2) {
      setError('Informe o seu nome (mínimo de 2 caracteres) para publicar a avaliação.')
      return
    }
    if (estrelas < 1 || estrelas > 5) {
      setError('Escolha uma nota de 1 a 5 estrelas.')
      return
    }
    if (comentario.length > REVIEW_COMMENT_MAX) {
      setError(`O comentário pode ter no máximo ${REVIEW_COMMENT_MAX} caracteres.`)
      return
    }

    setSending(true)
    try {
      await submitReview({ nome, estrelas, comentario })
      setSuccess(true)
      await onSubmitted?.()
      window.setTimeout(() => {
        handleClose()
      }, 1400)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('[Reviews] erro ao enviar avaliação:', err)
      setError('Não foi possível enviar a sua avaliação agora. Tente novamente em instantes.')
    } finally {
      setSending(false)
    }
  }

  const shownStars = hovered || estrelas
  const starLabels = ['Ruim', 'Regular', 'Bom', 'Muito bom', 'Excelente']

  return (
    <>
      <DrawerScrim $open={open} onClick={handleClose} aria-hidden="true" />
      <DrawerPanel
        ref={panelRef}
        $open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Avaliar a Pousada Lumiar"
        aria-hidden={!open}
      >
        <DrawerHead>
          <div>
            <h3>Avalie sua hospedagem</h3>
            <p>Conte como foi a sua experiência na Pousada Lumiar.</p>
          </div>
          <DrawerClose
            ref={closeRef}
            type="button"
            onClick={handleClose}
            aria-label="Fechar formulário"
          >
            <IconClose size={18} />
          </DrawerClose>
        </DrawerHead>

        <Form onSubmit={onSubmit} noValidate>
          <Field>
            <FieldLabel htmlFor="review-nome">Seu nome</FieldLabel>
            <TextInput
              id="review-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Como você quer aparecer na avaliação"
              maxLength={60}
              autoComplete="name"
              required
            />
          </Field>

          <Field>
            <FieldLabel as="span" id="review-stars-label">
              Sua nota
            </FieldLabel>
            <StarPicker role="radiogroup" aria-labelledby="review-stars-label">
              {[1, 2, 3, 4, 5].map((n) => (
                <StarButton
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={estrelas === n}
                  aria-label={`${n} estrela${n > 1 ? 's' : ''}`}
                  tabIndex={estrelas === n || (estrelas === 0 && n === 1) ? 0 : -1}
                  $active={n <= shownStars}
                  onClick={() => setEstrelas(n)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
                      e.preventDefault()
                      setEstrelas(Math.min(5, n + 1))
                    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
                      e.preventDefault()
                      setEstrelas(Math.max(1, n - 1))
                    }
                  }}
                  onMouseEnter={() => setHovered(n)}
                  onMouseLeave={() => setHovered(0)}
                  onFocus={() => setHovered(n)}
                  onBlur={() => setHovered(0)}
                >
                  <IconStar size={28} />
                </StarButton>
              ))}
              <StarHint aria-live="polite">
                {shownStars ? starLabels[shownStars - 1] : 'Escolha de 1 a 5'}
              </StarHint>
            </StarPicker>
          </Field>

          <Field>
            <FieldLabel htmlFor="review-comentario">Comentário (opcional)</FieldLabel>
            <TextArea
              id="review-comentario"
              value={comentario}
              onChange={(e) => setComentario(e.target.value.slice(0, REVIEW_COMMENT_MAX))}
              placeholder="O que você mais gostou na pousada?"
              maxLength={REVIEW_COMMENT_MAX}
            />
            <CounterRow>
              <span>Máximo de {REVIEW_COMMENT_MAX} caracteres</span>
              <Counter $limit={comentario.length >= REVIEW_COMMENT_MAX}>
                {comentario.length}/{REVIEW_COMMENT_MAX}
              </Counter>
            </CounterRow>
          </Field>

          {error && <FormError role="alert">{error}</FormError>}
          {success && (
            <FormSuccess role="status">
              Obrigado pela sua avaliação! Ela já está sendo exibida na página.
            </FormSuccess>
          )}

          <SubmitButton type="submit" disabled={sending || success}>
            {sending ? 'Enviando…' : success ? 'Avaliação enviada' : 'Enviar avaliação'}
          </SubmitButton>

          <DrawerNote>
            Sua avaliação é pública e aparece na seção de comentários da página inicial, ordenada da
            maior para a menor nota.
          </DrawerNote>
        </Form>
      </DrawerPanel>
    </>
  )
}
