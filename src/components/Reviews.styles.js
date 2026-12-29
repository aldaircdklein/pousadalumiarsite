import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/* ---------- Resumo (média) ---------- */

export const SummaryCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 560px;
  margin: 0 auto clamp(26px, 4vw, 40px);
  padding: clamp(20px, 3.4vw, 30px) clamp(22px, 4vw, 34px);
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};
  text-align: center;
`

export const SummaryScore = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-family: ${theme.fonts.display};
  line-height: 1;
  color: ${theme.colors.forest};

  strong {
    font-size: clamp(2.6rem, 7vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  span {
    font-size: 0.95rem;
    color: ${theme.colors.muted};
  }
`

export const StarsRow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 3px;

  svg {
    color: inherit;
  }
`

export const SummaryCount = styled.p`
  margin: 0;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${theme.colors.muted};
`

/* ---------- Lista de avaliações ---------- */

export const ReviewsGrid = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(14px, 2.4vw, 20px);

  ${media.md} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.lg} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const ReviewCard = styled.li`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: clamp(18px, 3vw, 26px);
  border-radius: ${theme.radii.md};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base}, border-color ${theme.motion.base};

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.goldSoft};
    box-shadow: ${theme.shadows.medium};
  }
`

export const ReviewHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`

export const ReviewName = styled.strong`
  font-family: ${theme.fonts.body};
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${theme.colors.forest};
`

export const ReviewComment = styled.p`
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.7;
  color: ${theme.colors.body};
  overflow-wrap: anywhere;
  text-wrap: pretty;
`

export const ReviewMeta = styled.span`
  font-size: 0.68rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${theme.colors.muted};
`

export const ReviewsEmpty = styled.p`
  margin: 0;
  padding: clamp(22px, 4vw, 34px);
  border-radius: ${theme.radii.md};
  border: 1px dashed ${theme.colors.sandDeep};
  background: ${theme.colors.white};
  font-size: 0.9rem;
  text-align: center;
  color: ${theme.colors.muted};
`

export const LoadMoreWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-top: clamp(22px, 3.6vw, 34px);
`

export const LoadMoreButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border-radius: ${theme.radii.pill};
  border: 1px solid rgba(18, 33, 27, 0.35);
  background: ${theme.colors.white};
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: ${theme.colors.forest};
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.fast}, background ${theme.motion.fast},
    color ${theme.motion.fast}, border-color ${theme.motion.fast};

  svg {
    color: ${theme.colors.gold};
    transition: color ${theme.motion.fast};
  }

  &:hover {
    transform: translateY(-2px);
    background: ${theme.colors.forest};
    border-color: ${theme.colors.forest};
    color: ${theme.colors.sand};

    svg {
      color: ${theme.colors.goldSoft};
    }
  }

  &:disabled {
    opacity: 0.55;
    cursor: wait;
    transform: none;
  }
`

export const ReviewsActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: clamp(24px, 4vw, 36px);
`

/** Botão principal "Avaliar a pousada" (mesma linguagem do DarkButton). */
export const ReviewTrigger = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 28px;
  border-radius: ${theme.radii.pill};
  background: ${theme.colors.forest};
  font-family: ${theme.fonts.body};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  line-height: 1;
  color: ${theme.colors.sand};
  box-shadow: 0 18px 34px -20px rgba(18, 33, 27, 0.9);
  transition: transform ${theme.motion.fast}, background ${theme.motion.fast};

  svg {
    color: ${theme.colors.gold};
  }

  &:hover {
    transform: translateY(-2px);
    background: ${theme.colors.moss};
  }

  &:active {
    transform: translateY(0);
  }
`

/* ---------- Gaveta (drawer) do formulário ---------- */

export const DrawerScrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 94;
  background: rgba(8, 16, 13, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity ${theme.motion.base};
`

export const DrawerPanel = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 96;
  display: flex;
  flex-direction: column;
  width: min(92vw, 420px);
  height: 100%;
  max-height: 100dvh;
  padding: 20px 24px calc(26px + env(safe-area-inset-bottom, 0px));
  background: ${theme.colors.white};
  border-left: 1px solid ${theme.colors.sandDeep};
  box-shadow: -24px 0 60px -30px rgba(0, 0, 0, 0.55);
  overflow-y: auto;
  overscroll-behavior: contain;
  transform: translateX(${({ $open }) => ($open ? '0' : '100%')});
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: transform ${theme.motion.base}, visibility ${theme.motion.base};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const DrawerHead = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 16px;
  margin-bottom: 18px;
  border-bottom: 1px solid ${theme.colors.sandDeep};

  h3 {
    margin: 0 0 6px;
    font-size: clamp(1.2rem, 3vw, 1.4rem);
    line-height: 1.2;
  }

  p {
    margin: 0;
    font-size: 0.8rem;
    line-height: 1.55;
    color: ${theme.colors.muted};
  }
`

export const DrawerClose = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid ${theme.colors.sandDeep};
  color: ${theme.colors.forest};
  transition: background ${theme.motion.fast}, color ${theme.motion.fast}, border-color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.forest};
    border-color: ${theme.colors.forest};
    color: ${theme.colors.sand};
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const FieldLabel = styled.label`
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${theme.colors.muted};
`

export const TextInput = styled.input`
  width: 100%;
  padding: 14px 16px;
  border-radius: ${theme.radii.sm};
  border: 1px solid ${theme.colors.sandDeep};
  background: ${theme.colors.sand};
  font-family: ${theme.fonts.body};
  font-size: 0.95rem;
  color: ${theme.colors.ink};
  transition: border-color ${theme.motion.fast}, background ${theme.motion.fast};

  &::placeholder {
    color: ${theme.colors.muted};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.gold};
    background: ${theme.colors.white};
  }
`

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 104px;
  padding: 14px 16px;
  border-radius: ${theme.radii.sm};
  border: 1px solid ${theme.colors.sandDeep};
  background: ${theme.colors.sand};
  font-family: ${theme.fonts.body};
  font-size: 0.95rem;
  line-height: 1.6;
  color: ${theme.colors.ink};
  resize: vertical;
  transition: border-color ${theme.motion.fast}, background ${theme.motion.fast};

  &::placeholder {
    color: ${theme.colors.muted};
  }

  &:focus {
    outline: none;
    border-color: ${theme.colors.gold};
    background: ${theme.colors.white};
  }
`

export const CounterRow = styled.span`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.7rem;
  color: ${theme.colors.muted};
`

export const Counter = styled.span`
  font-variant-numeric: tabular-nums;
  color: ${({ $limit }) => ($limit ? '#b4543f' : theme.colors.muted)};
`

export const StarPicker = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
`

export const StarButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 8px;
  line-height: 0;
  color: ${({ $active }) => ($active ? theme.colors.gold : theme.colors.sandDeep)};
  transition: transform ${theme.motion.fast}, color ${theme.motion.fast};

  &:hover,
  &:focus-visible {
    transform: scale(1.12);
  }
`

export const StarHint = styled.span`
  flex: 1 1 100%;
  font-size: 0.76rem;
  line-height: 1.4;
  color: ${theme.colors.body};

  ${media.sm} {
    flex: 0 0 auto;
    margin-left: 6px;
    font-size: 0.8rem;
  }
`

export const FormError = styled.p`
  margin: 0;
  padding: 12px 14px;
  border-radius: ${theme.radii.sm};
  background: rgba(180, 84, 63, 0.1);
  border-left: 3px solid #b4543f;
  font-size: 0.82rem;
  line-height: 1.55;
  color: #8a3f2e;
`

export const FormSuccess = styled.p`
  margin: 0;
  padding: 12px 14px;
  border-radius: ${theme.radii.sm};
  background: rgba(47, 81, 66, 0.1);
  border-left: 3px solid ${theme.colors.moss};
  font-size: 0.84rem;
  line-height: 1.55;
  color: ${theme.colors.moss};
`

export const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 16px 26px;
  border-radius: ${theme.radii.pill};
  background: linear-gradient(120deg, ${theme.colors.gold}, #b8974f);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${theme.colors.forest};
  box-shadow: 0 14px 30px -16px rgba(200, 169, 106, 0.95);
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast}, opacity ${theme.motion.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 34px -16px rgba(200, 169, 106, 1);
  }

  &:disabled {
    opacity: 0.6;
    cursor: wait;
    transform: none;
  }
`

export const DrawerNote = styled.p`
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.6;
  color: ${theme.colors.muted};
`
