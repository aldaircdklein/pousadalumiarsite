import styled from 'styled-components'
import { theme } from '../styles/theme.jsx'

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  background: ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};
  user-select: none;
  touch-action: pan-y;
`

export const Track = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: ${({ $ratio }) => $ratio || '4 / 3'};
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transform: scale(1.04);
    transition: opacity ${theme.motion.slow}, transform 900ms ease;
    pointer-events: none;
  }

  img.is-active {
    opacity: 1;
    transform: scale(1);
    pointer-events: auto;
  }
`

export const Caption = styled.figcaption`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 46px clamp(16px, 4vw, 26px) clamp(16px, 3vw, 22px);
  background: linear-gradient(180deg, transparent, rgba(10, 20, 16, 0.82));
  color: ${theme.colors.sand};
  font-size: clamp(0.78rem, 2.4vw, 0.9rem);
  letter-spacing: 0.03em;
  text-align: left;
`

const controlBase = `
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(247, 244, 237, 0.92);
  color: ${theme.colors.forest};
  box-shadow: 0 10px 24px -14px rgba(0, 0, 0, 0.75);
  transition: background ${theme.motion.fast}, transform ${theme.motion.fast}, color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.gold};
    transform: translateY(-50%) scale(1.06);
  }

  @media (max-width: 575px) {
    width: 38px;
    height: 38px;
  }
`

export const Prev = styled.button`
  ${controlBase}
  left: 12px;
`

export const Next = styled.button`
  ${controlBase}
  right: 12px;
`

export const Dots = styled.div`
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  gap: 7px;

  button {
    width: 8px;
    height: 8px;
    padding: 0;
    border-radius: 50%;
    background: rgba(247, 244, 237, 0.45);
    transition: background ${theme.motion.fast}, width ${theme.motion.fast};

    &.is-active {
      width: 22px;
      border-radius: 999px;
      background: ${theme.colors.gold};
    }
  }
`
