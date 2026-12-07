import styled from 'styled-components'
import { theme } from '../styles/theme.jsx'

export const CenterActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: clamp(26px, 4vw, 40px);
`

/**
 * Ação secundária para usar sobre fundo claro (branco/areia).
 * Substitui o `$variant="ghost"` do Button (que é pensado para fundo escuro),
 * garantindo contraste AA: texto e borda em verde-mata sobre fundo branco.
 */
export const SecondaryAction = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 28px;
  border-radius: ${theme.radii.pill};
  font-family: ${theme.fonts.body};
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  line-height: 1;
  cursor: pointer;
  background: ${theme.colors.white};
  color: ${theme.colors.forest} !important;
  border: 1px solid rgba(18, 33, 27, 0.35);
  box-shadow: ${theme.shadows.soft};
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast},
    border-color ${theme.motion.fast}, background ${theme.motion.fast}, color ${theme.motion.fast};

  svg {
    color: ${theme.colors.moss};
    transition: color ${theme.motion.fast};
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${theme.colors.forest};
    background: ${theme.colors.forest};
    color: ${theme.colors.sand} !important;
    box-shadow: ${theme.shadows.medium};

    svg {
      color: ${theme.colors.goldSoft};
    }
  }

  &:active {
    transform: translateY(0);
  }
`

export const InfoBox = styled.div`
  margin-top: clamp(20px, 3vw, 28px);
  padding: clamp(18px, 3.4vw, 26px);
  border-radius: ${theme.radii.md};
  background: ${theme.colors.sand};
  border: 1px solid ${theme.colors.sandDeep};
  font-size: 0.92rem;
  line-height: 1.75;

  p {
    margin: 0 0 8px;
  }

  p:last-child {
    margin-bottom: 0;
  }

  strong {
    color: ${theme.colors.forest};
  }
`

export const Alert = styled.div`
  margin-top: 16px;
  padding: 14px 18px;
  border-radius: ${theme.radii.sm};
  background: rgba(200, 169, 106, 0.16);
  border-left: 3px solid ${theme.colors.gold};
  font-size: 0.86rem;
  line-height: 1.65;
  color: ${theme.colors.ink};
`

export const Badge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: ${theme.radii.pill};
  background: ${theme.colors.gold};
  color: ${theme.colors.forest};
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`

export const HourRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px dashed ${theme.colors.sandDeep};

  &:last-of-type {
    border-bottom: 0;
  }

  span {
    font-size: 0.9rem;
    color: ${theme.colors.body};
  }

  strong {
    color: ${theme.colors.forest};
  }
`

export const LegalText = styled.p`
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.75;
  color: ${theme.colors.muted};
  text-align: justify;
`
