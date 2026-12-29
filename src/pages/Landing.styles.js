import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/**
 * Ajustes locais da landing que complementam os estilos globais.
 * (O `Section $tone="dark"` já aplica as cores corretas de título/kicker.)
 */
export const Steps = styled.ol`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(14px, 2.4vw, 22px);
  counter-reset: step;

  ${media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const Step = styled.li`
  position: relative;
  padding: clamp(22px, 3.4vw, 30px);
  border-radius: ${theme.radii.lg};
  background: rgba(247, 244, 237, 0.06);
  border: 1px solid rgba(200, 169, 106, 0.28);
  counter-increment: step;

  &::before {
    content: counter(step, decimal-leading-zero);
    display: block;
    font-family: ${theme.fonts.display};
    font-size: 2rem;
    line-height: 1;
    color: ${theme.colors.gold};
    margin-bottom: 12px;
  }

  h3 {
    margin: 0 0 8px;
    font-size: 1.15rem;
    color: ${theme.colors.sand};
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    color: rgba(247, 244, 237, 0.75);
  }
`

export const PerkGrid = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;

  ${media.sm} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.lg} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const Perk = styled.li`
  display: flex;
  gap: 14px;
  padding: clamp(18px, 3vw, 24px);
  border-radius: ${theme.radii.md};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base};

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${theme.shadows.medium};
  }

  svg {
    flex: 0 0 auto;
    color: ${theme.colors.gold};
    margin-top: 2px;
  }

  strong {
    display: block;
    font-size: 0.95rem;
    color: ${theme.colors.forest};
    margin-bottom: 4px;

    /* Selo de comodidade condicional ao lado do título */
    .amenity-tag {
      margin-left: 8px;
      vertical-align: 1px;
    }
  }

  span {
    font-size: 0.86rem;
    line-height: 1.6;
    color: ${theme.colors.body};
  }
`

export const ProductFrame = styled.div`
  display: grid;
  gap: clamp(18px, 3vw, 30px);
  padding: clamp(22px, 4vw, 40px);
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};

  ${media.lg} {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }
`

export const PriceTag = styled.div`
  display: inline-flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 20px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.sand};
  border: 1px dashed ${theme.colors.gold};
  margin-bottom: 18px;

  strong {
    font-family: ${theme.fonts.display};
    font-size: 1.5rem;
    color: ${theme.colors.forest};
  }

  span {
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.muted};
  }
`

export const FaqList = styled.div`
  display: grid;
  gap: 12px;
  max-width: 820px;
  margin: 0 auto;
`

export const FaqItem = styled.details`
  border: 1px solid ${theme.colors.sandDeep};
  border-radius: ${theme.radii.md};
  background: ${theme.colors.white};
  box-shadow: ${theme.shadows.soft};
  padding: 0;
  overflow: hidden;

  summary {
    cursor: pointer;
    list-style: none;
    padding: 16px 20px;
    font-size: 0.95rem;
    font-weight: 600;
    color: ${theme.colors.forest};
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: '+';
      font-size: 1.3rem;
      line-height: 1;
      color: ${theme.colors.gold};
      transition: transform ${theme.motion.fast};
    }
  }

  &[open] summary::after {
    transform: rotate(45deg);
  }

  p {
    margin: 0;
    padding: 0 20px 18px;
    font-size: 0.9rem;
    line-height: 1.7;
    color: ${theme.colors.body};
  }
`
