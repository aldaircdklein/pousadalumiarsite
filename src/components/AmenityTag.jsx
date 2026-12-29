import styled from 'styled-components'
import { theme } from '../styles/theme.jsx'

/**
 * Selo discreto para comodidades que não valem para todos os quartos
 * (ex.: ar-condicionado apenas em alguns quartos).
 *
 * - `tone="light"` → para cartões brancos/areia (padrão).
 * - `tone="dark"`  → para fundos verde-mata.
 */
export const PartialTag = styled.span`
  /* "&&" dobra a especificidade para vencer regras genéricas como "FeatureItem span" */
  && {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2px 9px;
    border-radius: ${theme.radii.pill};
    font-size: 0.58rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    line-height: 1.5;
    text-transform: uppercase;
    white-space: nowrap;
    vertical-align: middle;
    color: ${({ $tone }) => ($tone === 'dark' ? theme.colors.goldSoft : '#7a5c1f')};
    background: ${({ $tone }) =>
      $tone === 'dark' ? 'rgba(200, 169, 106, 0.16)' : 'rgba(200, 169, 106, 0.22)'};
    border: 1px solid
      ${({ $tone }) =>
        $tone === 'dark' ? 'rgba(200, 169, 106, 0.45)' : 'rgba(200, 169, 106, 0.55)'};
  }
`

/**
 * Texto padrão do selo de comodidade condicional.
 * Mantido em constante para reuso (UI, SEO e dados).
 */
export const PARTIAL_ROOMS_LABEL = 'apenas alguns quartos'

/**
 * Selo de comodidade condicional.
 * @param {{tone?: 'light'|'dark', label?: string, title?: string}} props
 */
export default function AmenityTag({ tone = 'light', label = PARTIAL_ROOMS_LABEL, title }) {
  return (
    <PartialTag
      className="amenity-tag"
      $tone={tone}
      title={title || `Disponível ${label} — confirme na reserva`}
    >
      {label}
    </PartialTag>
  )
}
