import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/** Card de destaque: player grande + painel de informação. */
export const FeaturedCard = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(18px, 3vw, 34px);
  padding: clamp(18px, 3vw, 28px);
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};

  ${media.lg} {
    grid-template-columns: 1.45fr 1fr;
    align-items: center;
  }
`

export const FeaturedPoster = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: ${theme.radii.md};
  background: #0a1410;
  box-shadow: ${theme.shadows.soft};

  iframe {
    width: 100%;
    height: 100%;
  }
`

export const PosterButton = styled.button`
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
    transition: transform ${theme.motion.slow}, filter ${theme.motion.base};
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: radial-gradient(
        70% 70% at 50% 50%,
        rgba(8, 16, 12, 0.62) 0%,
        rgba(8, 16, 12, 0.34) 55%,
        rgba(8, 16, 12, 0.15) 100%
      );
  }

  .cta {
    position: absolute;
    top: 50%;
    left: 50%;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 26px;
    padding-left: 29px;
    border-radius: ${theme.radii.pill};
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    white-space: nowrap;
    color: ${theme.colors.forest};
    background: ${theme.colors.gold};
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(18, 33, 27, 0.35);
    transform: translate(-50%, -50%);
    transition: transform ${theme.motion.base}, background ${theme.motion.base};
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.04);
    filter: brightness(1.05);
  }

  &:hover .cta,
  &:focus-visible .cta {
    transform: translate(-50%, -50%) scale(1.05);
    background: ${theme.colors.goldSoft};
  }
`

export const FeaturedBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const FeaturedBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  align-self: flex-start;
  padding: 6px 14px;
  border-radius: ${theme.radii.pill};
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${theme.colors.gold};
  background: rgba(200, 169, 106, 0.14);
  border: 1px solid rgba(200, 169, 106, 0.38);
`

export const FeaturedTitle = styled.h2`
  margin: 0;
  font-size: clamp(1.4rem, 3vw, 1.85rem);
  line-height: 1.18;
  text-wrap: balance;
`

export const FeaturedText = styled.p`
  margin: 0;
  font-size: clamp(0.9rem, 2.3vw, 0.98rem);
  line-height: 1.75;
  color: ${theme.colors.body};
  text-wrap: pretty;
`

export const StatsRow = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 4px 0 0;

  li {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 88px;
    padding: 12px 16px;
    border-radius: ${theme.radii.md};
    background: ${theme.colors.sand};
    border: 1px solid ${theme.colors.sandDeep};
  }

  strong {
    font-family: ${theme.fonts.display};
    font-size: 1.45rem;
    line-height: 1;
    color: ${theme.colors.forest};
  }

  span {
    font-size: 0.64rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.muted};
  }
`

export const FeaturedActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
`
