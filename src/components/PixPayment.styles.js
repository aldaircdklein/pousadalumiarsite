import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/**
 * Bloco de pagamento via PIX.
 * Cartão em duas colunas (QR Code + dados) que se empilha no mobile.
 */
export const PixCard = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: clamp(22px, 3.6vw, 38px);
  padding: clamp(22px, 4vw, 38px);
  border-radius: ${theme.radii.lg};
  background: ${({ $tone }) => ($tone === 'sand' ? theme.colors.sand : theme.colors.white)};
  border: 1px solid ${theme.colors.sandDeep};
  box-shadow: ${theme.shadows.medium};

  ${media.md} {
    grid-template-columns: auto 1fr;
    align-items: center;
  }
`

export const QrBox = styled.figure`
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: clamp(14px, 2.4vw, 20px);
  border-radius: ${theme.radii.md};
  background: ${theme.colors.white};
  border: 1px dashed ${theme.colors.gold};
  box-shadow: ${theme.shadows.soft};

  img {
    width: clamp(180px, 34vw, 220px);
    height: auto;
    border-radius: ${theme.radii.sm};
  }

  figcaption {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: ${theme.colors.muted};
    text-align: center;
  }
`

export const PixBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const PixBadge = styled.span`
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
  color: ${theme.colors.moss};
  background: rgba(47, 81, 66, 0.1);
  border: 1px solid rgba(47, 81, 66, 0.28);
`

export const PixTitle = styled.h3`
  margin: 0;
  font-size: clamp(1.2rem, 2.6vw, 1.5rem);
  line-height: 1.2;
`

export const PixText = styled.p`
  margin: 0;
  font-size: clamp(0.88rem, 2.2vw, 0.95rem);
  line-height: 1.75;
  color: ${theme.colors.body};
`

export const PixFieldLabel = styled.span`
  display: block;
  margin-bottom: 6px;
  font-size: 0.66rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: ${theme.colors.muted};
`

export const CopyRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;

  ${media.sm} {
    flex-direction: row;
    align-items: stretch;
  }
`

export const CopyInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 14px 16px;
  border-radius: ${theme.radii.sm};
  border: 1px solid ${theme.colors.sandDeep};
  background: ${theme.colors.white};
  font-family: ${theme.fonts.body};
  font-size: 0.78rem;
  line-height: 1.5;
  color: ${theme.colors.body};
  cursor: default;
  text-overflow: ellipsis;

  &:focus {
    outline: none;
    border-color: ${theme.colors.gold};
  }
`

export const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  flex: 0 0 auto;
  padding: 14px 24px;
  border-radius: ${theme.radii.pill};
  font-family: ${theme.fonts.body};
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1;
  white-space: nowrap;
  color: ${({ $copied }) => ($copied ? theme.colors.sand : theme.colors.forest)};
  background: ${({ $copied }) =>
    $copied
      ? theme.colors.moss
      : `linear-gradient(120deg, ${theme.colors.gold}, #b8974f)`};
  box-shadow: 0 14px 30px -16px rgba(200, 169, 106, 0.95);
  transition: transform ${theme.motion.fast}, background ${theme.motion.fast},
    color ${theme.motion.fast}, box-shadow ${theme.motion.fast};

  svg {
    color: currentColor;
  }

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`

export const PixHolder = styled.p`
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.7;
  color: ${theme.colors.body};

  strong {
    color: ${theme.colors.forest};
  }
`

export const PixNote = styled.p`
  margin: 0;
  font-size: 0.72rem;
  line-height: 1.65;
  color: ${theme.colors.muted};
`
