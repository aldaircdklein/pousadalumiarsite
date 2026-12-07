import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(12px, 2.4vw, 20px);

  ${media.md} {
    grid-template-columns: repeat(3, 1fr);
  }
`

export const CardLink = styled.a`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: clamp(16px, 3vw, 22px);
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  border-radius: ${theme.radii.lg};
  box-shadow: ${theme.shadows.soft};
  color: ${theme.colors.ink} !important;
  transition: transform ${theme.motion.base}, box-shadow ${theme.motion.base}, border-color ${theme.motion.base};

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.gold};
    box-shadow: ${theme.shadows.medium};
    color: ${theme.colors.ink} !important;
  }

  strong {
    display: block;
    font-family: ${theme.fonts.body};
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.forest};
  }

  small {
    display: block;
    font-size: 0.82rem;
    color: ${theme.colors.muted};
  }
`

export const IconWrap = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${({ $brand }) => {
    if ($brand === 'whatsapp') return 'rgba(37, 211, 102, 0.14)'
    if ($brand === 'instagram') return 'rgba(214, 41, 118, 0.12)'
    if ($brand === 'facebook') return 'rgba(24, 119, 242, 0.12)'
    return 'rgba(200, 169, 106, 0.18)'
  }};
  color: ${({ $brand }) => {
    if ($brand === 'whatsapp') return '#128c4a'
    if ($brand === 'instagram') return '#b62b6c'
    if ($brand === 'facebook') return '#1877f2'
    return theme.colors.gold
  }};

  img {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    object-fit: cover;
  }
`

export const SectionTitle = styled.h2`
  margin: 0 0 clamp(20px, 3.5vw, 32px);
  text-align: center;
`
