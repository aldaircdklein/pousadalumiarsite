import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/**
 * "Anúncio" de quarto para reserva — layout sem imagem.
 * Cartão editorial em duas colunas: preço em destaque + detalhes.
 */
export const OfferCard = styled.article`
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(22px, 3.6vw, 44px);
  padding: clamp(24px, 4.4vw, 48px);
  border-radius: ${theme.radii.lg};
  background: ${theme.colors.white};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};
  overflow: hidden;

  /* Faixa dourada decorativa no topo */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto 0;
    height: 4px;
    background: linear-gradient(
      90deg,
      ${theme.colors.gold} 0%,
      ${theme.colors.goldSoft} 45%,
      rgba(200, 169, 106, 0.25) 100%
    );
  }

  ${media.lg} {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: center;
  }
`

export const OfferAside = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: clamp(20px, 3vw, 30px);
  border-radius: ${theme.radii.md};
  background: linear-gradient(160deg, ${theme.colors.sand} 0%, ${theme.colors.sandDeep} 100%);
  border: 1px solid ${theme.colors.sandDeep};
`

export const OfferBadge = styled.span`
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

export const OfferPriceLabel = styled.span`
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: ${theme.colors.muted};
`

export const OfferPrice = styled.p`
  margin: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  gap: 4px;
  white-space: nowrap;
  font-family: ${theme.fonts.display};
  font-weight: 600;
  line-height: 1;
  color: ${theme.colors.forest};

  .currency,
  .period {
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: ${theme.colors.muted};
  }

  .value {
    font-size: clamp(2.4rem, 7vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.02em;
    color: ${theme.colors.forest};
  }
`

export const OfferPriceNote = styled.p`
  margin: 0;
  font-size: 0.68rem;
  line-height: 1.6;
  color: ${theme.colors.muted};
`

export const OfferBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const OfferTitle = styled.h2`
  margin: 0;
  font-size: clamp(1.4rem, 3.4vw, 1.95rem);
  line-height: 1.16;
  text-wrap: balance;

  em {
    font-style: italic;
    color: ${theme.colors.moss};
  }
`

export const OfferText = styled.p`
  margin: 0;
  font-size: clamp(0.92rem, 2.3vw, 1rem);
  line-height: 1.78;
  color: ${theme.colors.body};
  text-wrap: pretty;
`

export const OfferList = styled.ul`
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  margin: 6px 0 0;

  ${media.sm} {
    grid-template-columns: repeat(2, 1fr);
  }

  li {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    font-size: 0.86rem;
    line-height: 1.5;
    color: ${theme.colors.ink};

    /* Selo de comodidade condicional ao lado do rótulo */
    .amenity-tag {
      margin-left: 7px;
      vertical-align: 1px;
    }
  }

  svg {
    flex: 0 0 auto;
    margin-top: 3px;
    color: ${theme.colors.gold};
  }
`

export const OfferActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
`
