import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { media, theme } from '../styles/theme.jsx'

export const QuickNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;

  ${media.sm} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${media.lg} {
    grid-template-columns: repeat(5, 1fr);
  }
`

export const QuickLink = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 10px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.soft};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${theme.colors.forest} !important;
  text-align: center;
  transition: transform ${theme.motion.fast}, border-color ${theme.motion.fast},
    background ${theme.motion.fast}, color ${theme.motion.fast};

  svg {
    color: ${theme.colors.gold};
    transition: color ${theme.motion.fast};
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.gold};
    background: ${theme.colors.forest};
    color: ${theme.colors.sand} !important;

    svg {
      color: ${theme.colors.goldSoft};
    }
  }
`

export const WelcomePill = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 18px;
  padding: 7px 16px;
  border-radius: ${theme.radii.pill};
  border: 1px solid ${theme.colors.sandDeep};
  background: ${theme.colors.sand};
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${theme.colors.muted};

  svg {
    color: ${theme.colors.gold};
  }
`

export const CarouselBlock = styled.div`
  h3 {
    margin: 0 0 14px;
    font-family: ${theme.fonts.body};
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: ${theme.colors.moss};
  }
`

export const CarouselGrid = styled.div`
  display: grid;
  gap: clamp(22px, 4vw, 36px);

  ${media.lg} {
    grid-template-columns: 1fr 1fr;
  }
`

export const CtaBand = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  text-align: center;
  padding: clamp(28px, 5vw, 48px) clamp(18px, 4vw, 40px);
  border-radius: ${theme.radii.lg};
  background: linear-gradient(130deg, rgba(200, 169, 106, 0.16), rgba(47, 81, 66, 0.3));
  border: 1px solid rgba(200, 169, 106, 0.35);

  p {
    margin: 0;
    max-width: 52ch;
    font-size: 0.95rem;
    color: rgba(247, 244, 237, 0.82);
  }
`

export const MapActions = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 26px;
`
