import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/**
 * Header/Hero.
 * - variant="home": imagem de fundo `background.webp` + logo por cima + frase de impacto.
 * - variant="page": imagem `banner.webp` (demais páginas) com título e subtítulo.
 * `--pv` define o ken-burns via custom property (GPU friendly).
 */
export const HeroSection = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: hidden;
  color: ${theme.colors.sand};
  background-color: ${theme.colors.forest};
  text-align: center;

  ${({ $variant }) =>
    $variant === 'home'
      ? `
        min-height: clamp(460px, 82svh, 780px);
        padding: clamp(56px, 9vw, 110px) ${theme.layout.gutter};
      `
      : `
        min-height: clamp(300px, 48svh, 430px);
        padding: clamp(48px, 8vw, 84px) ${theme.layout.gutter};
      `}
`

export const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  animation: kenburns 26s ease-in-out infinite alternate;
  will-change: transform;

  @keyframes kenburns {
    from { transform: scale(1) translate3d(0, 0, 0); }
    to { transform: scale(1.07) translate3d(0, -1.2%, 0); }
  }

  /* Nas páginas internas (banner.webp) o texto precisa vencer o logo embutido */
  ${({ $variant }) =>
    $variant === 'page' &&
    `
      filter: saturate(0.85) contrast(1.05);
      transform: scale(1.02);
    `}
`

/**
 * Container da camada de fundo (imagem + scrim).
 * Fica fora do stacking isolado do conteúdo para respeitar o `inset`
 * e libera o ken-burns.
 */
export const HeroBackdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
`

export const HeroScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  backdrop-filter: ${({ $variant }) =>
    $variant === 'page' ? 'blur(3px) saturate(80%) brightness(0.92)' : 'none'};
  -webkit-backdrop-filter: ${({ $variant }) =>
    $variant === 'page' ? 'blur(3px) saturate(80%) brightness(0.92)' : 'none'};
  background: ${({ $variant }) =>
    $variant === 'home'
      ? `linear-gradient(180deg, rgba(10, 20, 16, 0.55) 0%, rgba(10, 20, 16, 0.68) 60%, rgba(10, 20, 16, 0.86) 100%),
         radial-gradient(120% 90% at 50% 40%, rgba(12, 24, 19, 0.15) 0%, rgba(12, 24, 19, 0.55) 100%)`
      : `radial-gradient(85% 85% at 50% 50%, rgba(10, 20, 16, 0.74) 0%, rgba(10, 20, 16, 0.84) 55%, rgba(10, 20, 16, 0.94) 100%)`};
`

export const HeroContentWrap = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
`

export const HeroContent = styled.div`
  position: relative;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  animation: rise ${theme.motion.slow} both;

  @keyframes rise {
    from { opacity: 0; transform: translateY(22px); }
    to { opacity: 1; transform: translateY(0); }
  }
`

export const HeroLogo = styled.img`
  display: block;
  width: clamp(160px, 34vw, 250px);
  height: auto;
  margin: 0 auto clamp(18px, 3vw, 30px);
  filter: drop-shadow(0 22px 44px rgba(0, 0, 0, 0.55));
  animation: floatLogo 7s ease-in-out infinite;

  @keyframes floatLogo {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-7px); }
  }

  ${media.lg} {
    width: clamp(190px, 20vw, 260px);
  }
`

export const Eyebrow = styled.p`
  margin: 0 0 14px;
  font-size: clamp(0.62rem, 2.4vw, 0.76rem);
  font-weight: 500;
  letter-spacing: 0.42em;
  text-transform: uppercase;
  color: ${theme.colors.gold};

  &::before,
  &::after {
    content: '';
    display: inline-block;
    width: clamp(18px, 6vw, 46px);
    height: 1px;
    margin: 0 12px 4px;
    background: currentColor;
    opacity: 0.6;
    vertical-align: middle;
  }
`

export const HeroTitle = styled.h1`
  margin: 0 0 16px;
  font-family: ${theme.fonts.display};
  font-size: ${({ $variant }) =>
    $variant === 'home' ? 'clamp(2rem, 7vw, 4rem)' : 'clamp(1.75rem, 5.4vw, 2.9rem)'};
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: ${theme.colors.sand};
  text-wrap: balance;
  text-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);

  em {
    font-style: italic;
    color: ${theme.colors.goldSoft};
  }
`

export const HeroLead = styled.p`
  max-width: 620px;
  margin: 0 auto;
  font-size: clamp(0.94rem, 2.6vw, 1.1rem);
  font-weight: 300;
  line-height: 1.7;
  color: rgba(247, 244, 237, 0.86);
  text-wrap: pretty;
`

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: clamp(24px, 4vw, 36px);
`

export const HeroMeta = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 22px;
  margin-top: clamp(26px, 4vw, 38px);
  font-size: clamp(0.7rem, 2.2vw, 0.8rem);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(247, 244, 237, 0.72);

  li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  li + li::before {
    content: '';
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: ${theme.colors.gold};
    margin-right: 6px;
    opacity: 0.8;
  }
`
