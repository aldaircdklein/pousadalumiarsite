import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

export const Frame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.medium};
  background: ${theme.colors.forest};

  iframe {
    width: 100%;
    height: 100%;
  }
`

export const MapFrame = styled.div`
  position: relative;
  width: 100%;
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.soft};
  background: ${theme.colors.sandDeep};
  min-height: 300px;

  iframe {
    width: 100%;
    height: clamp(280px, 45vw, 420px);
  }

  ${media.md} {
    min-height: 380px;
  }
`

export const FeatureGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(10px, 2vw, 16px);

  ${media.sm} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${media.lg} {
    grid-template-columns: repeat(6, 1fr);
  }
`

export const FeatureItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: clamp(16px, 2.6vw, 22px) 12px;
  text-align: center;
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  border-radius: ${theme.radii.md};
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.base}, border-color ${theme.motion.base}, box-shadow ${theme.motion.base};

  svg {
    color: ${theme.colors.gold};
  }

  span {
    font-size: 0.74rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    line-height: 1.35;
    color: ${theme.colors.ink};
  }

  /* Selo de comodidade condicional: aproxima-o do rótulo (o grid tem gap 10px) */
  .amenity-tag {
    margin-top: -5px;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.goldSoft};
    box-shadow: ${theme.shadows.medium};
  }
`

export const Split = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(20px, 4vw, 40px);
  align-items: center;

  ${media.lg} {
    grid-template-columns: ${({ $reverse }) => ($reverse ? '1fr 1.1fr' : '1.1fr 1fr')};
  }
`

export const SplitMedia = styled.div`
  order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  border-radius: ${theme.radii.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.medium};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    aspect-ratio: ${({ $ratio }) => $ratio || '4 / 3'};
  }

  ${media.lg} {
    order: ${({ $reverse }) => ($reverse ? 1 : 2)};
  }
`

export const SplitContent = styled.div`
  order: ${({ $reverse }) => ($reverse ? 2 : 1)};

  ${media.lg} {
    order: ${({ $reverse }) => ($reverse ? 2 : 1)};
  }
`
