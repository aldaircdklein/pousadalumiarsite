import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(10px, 2vw, 18px);

  ${media.md} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${media.lg} {
    grid-template-columns: repeat(4, 1fr);
  }
`

export const Tile = styled.button`
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  overflow: hidden;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.soft};
  cursor: zoom-in;
  grid-column: ${({ $wide }) => ($wide ? 'span 2' : 'auto')};
  aspect-ratio: ${({ $wide }) => ($wide ? '16 / 9' : '4 / 5')};
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base};

  ${media.md} {
    aspect-ratio: ${({ $wide }) => ($wide ? '16 / 7' : '4 / 5')};
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${theme.motion.slow}, filter ${theme.motion.base};
  }

  &:hover,
  &:focus-visible {
    box-shadow: ${theme.shadows.medium};
    transform: translateY(-3px);

    img {
      transform: scale(1.05);
      filter: brightness(1.06);
    }
  }
`

export const Lightbox = styled.div`
  position: fixed;
  inset: 0;
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(12px, 3vw, 40px);
  background: rgba(8, 16, 12, 0.95);
  backdrop-filter: blur(6px);
  animation: fadeIn ${theme.motion.base} both;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  figure {
    margin: 0;
    max-width: min(1100px, 100%);
    max-height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  img {
    max-width: 100%;
    max-height: 78svh;
    object-fit: contain;
    border-radius: ${theme.radii.sm};
    box-shadow: 0 40px 90px -40px rgba(0, 0, 0, 0.9);
  }

  figcaption {
    font-size: 0.78rem;
    letter-spacing: 0.08em;
    color: rgba(247, 244, 237, 0.7);
    text-align: center;
  }
`

export const CloseBtn = styled.button`
  position: absolute;
  top: clamp(10px, 2.4vw, 22px);
  right: clamp(10px, 2.4vw, 22px);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: rgba(247, 244, 237, 0.12);
  color: ${theme.colors.sand};
  border: 1px solid rgba(247, 244, 237, 0.22);
  transition: background ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.gold};
    color: ${theme.colors.forest};
  }
`

export const NavBtn = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(247, 244, 237, 0.12);
  color: ${theme.colors.sand};
  border: 1px solid rgba(247, 244, 237, 0.22);
  transition: background ${theme.motion.fast}, color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.gold};
    color: ${theme.colors.forest};
  }

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  &.prev { left: clamp(8px, 2vw, 26px); }
  &.next { right: clamp(8px, 2.4vw, 26px); }

  @media (max-width: 575px) {
    width: 40px;
    height: 40px;
  }
`
