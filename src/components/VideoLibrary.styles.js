import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/** Filtros por tema (chips). */
export const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin: 0 auto clamp(24px, 4vw, 38px);
  max-width: 760px;
`

export const FilterTab = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: ${theme.radii.pill};
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  line-height: 1;
  cursor: pointer;
  color: ${({ $active }) => ($active ? theme.colors.sand : theme.colors.forest)};
  background: ${({ $active }) => ($active ? theme.colors.forest : theme.colors.white)};
  border: 1px solid ${({ $active }) => ($active ? theme.colors.forest : theme.colors.sandDeep)};
  box-shadow: ${({ $active }) => ($active ? theme.shadows.medium : theme.shadows.soft)};
  transition: background ${theme.motion.fast}, color ${theme.motion.fast},
    border-color ${theme.motion.fast}, transform ${theme.motion.fast};

  span {
    font-size: 0.68rem;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: ${theme.radii.pill};
    background: ${({ $active }) =>
      $active ? 'rgba(247, 244, 237, 0.18)' : theme.colors.sand};
    color: ${({ $active }) => ($active ? theme.colors.goldSoft : theme.colors.muted)};
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${theme.colors.gold};
  }
`

/** Grade de cards de vídeo. */
export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(16px, 2.6vw, 26px);

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: repeat(${({ $columns }) => $columns || 3}, minmax(0, 1fr));
  }
`

export const Card = styled.article`
  display: grid;
  grid-template-rows: auto 1fr;
  height: 100%;
  overflow: hidden;
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base},
    border-color ${theme.motion.base};

  &:hover {
    transform: translateY(-4px);
    border-color: ${theme.colors.goldSoft};
    box-shadow: ${theme.shadows.medium};
  }
`

export const CardMedia = styled.button`
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  cursor: pointer;
  background: ${theme.colors.forest};
  isolation: isolate;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 20, 16, 0) 45%, rgba(10, 20, 16, 0.55) 100%);
    transition: opacity ${theme.motion.base};
  }

  &:hover::after,
  &:focus-visible::after {
    opacity: 0.75;
  }
`

export const Thumb = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${theme.motion.slow}, filter ${theme.motion.base};

  ${Card}:hover & {
    transform: scale(1.045);
    filter: brightness(1.06);
  }
`

export const PlayBadge = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  padding-left: 3px;
  border-radius: 50%;
  color: ${theme.colors.forest};
  background: rgba(247, 244, 237, 0.94);
  box-shadow: ${theme.shadows.medium};
  transform: translate(-50%, -50%);
  transition: background ${theme.motion.base}, transform ${theme.motion.base},
    color ${theme.motion.base};

  ${Card}:hover & {
    transform: translate(-50%, -50%) scale(1.09);
    background: ${theme.colors.gold};
  }
`

export const VideoMeta = styled.span`
  position: absolute;
  right: 10px;
  bottom: 10px;
  z-index: 2;
  padding: 3px 9px;
  border-radius: ${theme.radii.pill};
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: ${theme.colors.sand};
  background: rgba(10, 20, 16, 0.72);
  backdrop-filter: blur(3px);
`

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  padding: clamp(16px, 2.6vw, 22px);

  .tag {
    align-self: flex-start;
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }

  h3 {
    margin: 0;
    font-size: 1.08rem;
    line-height: 1.25;
    color: ${theme.colors.forest};
  }

  p {
    margin: 0;
    font-size: 0.85rem;
    line-height: 1.62;
    color: ${theme.colors.body};
  }
`

export const YouTubeLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: auto;
  padding-top: 10px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${theme.colors.muted} !important;
  transition: color ${theme.motion.fast};

  svg {
    color: #c4302b;
  }

  &:hover {
    color: ${theme.colors.forest} !important;
  }
`

export const EmptyState = styled.p`
  padding: 40px 0;
  text-align: center;
  font-size: 0.9rem;
  color: ${theme.colors.muted};
`

/* ------------------------------- Modal ---------------------------------- */

export const Dialog = styled.div`
  position: fixed;
  inset: 0;
  z-index: 130;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(10px, 3vw, 40px);
  background: rgba(8, 16, 12, 0.92);
  backdrop-filter: blur(8px);
  animation: fadeIn ${theme.motion.base} both;
  overflow-y: auto;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`

export const DialogBody = styled.div`
  width: min(1040px, 100%);
  margin: auto;
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  background: ${theme.colors.white};
  box-shadow: ${theme.shadows.deep};
  animation: rise ${theme.motion.base} both;

  @keyframes rise {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 575px) {
    border-radius: ${theme.radii.md};
  }
`

export const DialogBar = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: clamp(14px, 2.4vw, 20px) clamp(16px, 2.8vw, 24px);
  background: ${({ $footer }) => ($footer ? theme.colors.sand : theme.colors.white)};
  border-bottom: ${({ $footer }) => ($footer ? '0' : `1px solid ${theme.colors.sandDeep}`)};
  border-top: ${({ $footer }) => ($footer ? `1px solid ${theme.colors.sandDeep}` : '0')};

  div {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  strong {
    font-family: ${theme.fonts.display};
    font-size: clamp(1.05rem, 3.2vw, 1.35rem);
    line-height: 1.2;
    color: ${theme.colors.forest};
  }

  div span {
    font-size: 0.82rem;
    line-height: 1.5;
    color: ${theme.colors.body};
  }

  ${({ $footer }) =>
    $footer &&
    `
    align-items: center;
    justify-content: space-between;
    font-size: 0.78rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${theme.colors.muted};

    button {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: ${theme.radii.pill};
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${theme.colors.forest};
      border: 1px solid ${theme.colors.sandDeep};
      background: ${theme.colors.white};
      transition: background ${theme.motion.fast}, color ${theme.motion.fast},
        border-color ${theme.motion.fast};

      &:hover {
        background: ${theme.colors.forest};
        border-color: ${theme.colors.forest};
        color: ${theme.colors.sand};
      }
    }
  `}
`

export const CloseBtn = styled.button`
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: ${theme.colors.forest};
  background: ${theme.colors.sand};
  border: 1px solid ${theme.colors.sandDeep};
  transition: background ${theme.motion.fast}, color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.forest};
    color: ${theme.colors.sand};
  }
`

export const DialogStage = styled.div`
  padding: clamp(10px, 2vw, 18px);
  background: ${theme.colors.forest};
`

export const PlayerBox = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: ${theme.radii.md};
  background: #0a1410;

  iframe {
    width: 100%;
    height: 100%;
  }

  .poster {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    cursor: pointer;
    background: #0a1410;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      filter: brightness(0.45);
      transition: filter ${theme.motion.base}, transform ${theme.motion.base};
    }

    .hint {
      position: absolute;
      top: 50%;
      left: 50%;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 12px 22px;
      border-radius: ${theme.radii.pill};
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      white-space: nowrap;
      color: ${theme.colors.forest};
      background: ${theme.colors.gold};
      box-shadow: ${theme.shadows.medium};
      transform: translate(-50%, -50%);
      transition: transform ${theme.motion.base};
    }

    &:hover img {
      filter: brightness(0.7);
      transform: scale(1.03);
    }

    &:hover .hint {
      transform: translate(-50%, -50%) scale(1.04);
    }

    @media (max-width: 575px) {
      .hint {
        padding: 10px 14px;
        font-size: 0.62rem;
        letter-spacing: 0.08em;
      }
    }
  }
`
