import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/** Rodapé institucional com navegação secundária, contato e SEO local. */
export const Foot = styled.footer`
  background: ${theme.colors.forest};
  color: rgba(247, 244, 237, 0.68);
  padding: clamp(44px, 7vw, 72px) 0 24px;
  border-top: 1px solid rgba(200, 169, 106, 0.24);
`

export const Inner = styled.div`
  max-width: ${theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${theme.layout.gutter};
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(28px, 5vw, 44px);

  ${media.md} {
    grid-template-columns: 1.4fr 1fr 1fr;
  }
`

export const Column = styled.div`
  h2,
  h3 {
    margin: 0 0 16px;
    font-family: ${theme.fonts.body};
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.26em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }

  p {
    margin: 0 0 10px;
    font-size: 0.86rem;
    line-height: 1.7;
  }

  address {
    font-style: normal;
    font-size: 0.86rem;
    line-height: 1.75;
  }
`

export const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;

  img {
    width: 54px;
    height: 54px;
    object-fit: contain;
    border-radius: 50%;
    border: 1px solid rgba(200, 169, 106, 0.4);
    padding: 3px;
  }

  strong {
    display: block;
    font-family: ${theme.fonts.display};
    font-size: 1.24rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${theme.colors.sand};
  }

  span {
    display: block;
    font-size: 0.6rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }
`

export const FootLinks = styled.ul`
  display: grid;
  gap: 9px;

  a {
    font-size: 0.86rem;
    color: rgba(247, 244, 237, 0.72);
    display: inline-flex;
    align-items: center;
    gap: 9px;

    &:hover {
      color: ${theme.colors.gold};
    }
  }
`

export const Socials = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 18px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(200, 169, 106, 0.35);
    color: ${theme.colors.goldSoft};
    transition: background ${theme.motion.fast}, color ${theme.motion.fast}, transform ${theme.motion.fast};

    &:hover {
      background: ${theme.colors.gold};
      color: ${theme.colors.forest};
      transform: translateY(-2px);
    }
  }
`

export const Bottom = styled.div`
  max-width: ${theme.layout.maxWidth};
  margin: clamp(32px, 5vw, 48px) auto 0;
  padding: 20px ${theme.layout.gutter} 0;
  border-top: 1px solid rgba(247, 244, 237, 0.12);
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  text-align: center;
  font-size: 0.74rem;
  color: rgba(247, 244, 237, 0.5);

  ${media.md} {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
  }
`
