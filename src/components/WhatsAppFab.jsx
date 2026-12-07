import styled from 'styled-components'
import { site } from '../data/site.js'
import { IconWhatsApp } from './icons.jsx'
import { media, theme } from '../styles/theme.jsx'

const Fab = styled.a`
  position: fixed;
  right: clamp(14px, 3vw, 26px);
  bottom: clamp(14px, 3vw, 26px);
  z-index: 80;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 20px 13px 16px;
  border-radius: ${theme.radii.pill};
  background: #25d366;
  color: #0b2318 !important;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  box-shadow: 0 18px 34px -14px rgba(37, 211, 102, 0.75);
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast},
    opacity ${theme.motion.base};
  opacity: 1;

  /* Esconde o FAB enquanto o menu lateral está aberto */
  body.is-locked & {
    opacity: 0;
    pointer-events: none;
    transform: translateY(16px);
  }

  span {
    display: none;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 24px 40px -14px rgba(37, 211, 102, 0.9);
    color: #0b2318 !important;
  }

  ${media.sm} {
    span {
      display: inline;
    }
  }
`

/** Botão flutuante de WhatsApp — CTA principal no mobile. */
export default function WhatsAppFab() {
  return (
    <Fab href={site.whatsappMessage} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Pousada Lumiar no WhatsApp">
      <IconWhatsApp size={22} />
      <span>Reservar</span>
    </Fab>
  )
}
