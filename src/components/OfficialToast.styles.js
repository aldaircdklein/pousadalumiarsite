import styled from 'styled-components'
import { media, theme } from '../styles/theme.jsx'

/* ---------- Toast "site oficial" (Home) ---------- */

export const ToastAnchor = styled.div`
  position: fixed;
  left: 50%;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  z-index: 1200;
  width: min(430px, calc(100vw - 32px));
  transform: translateX(-50%);
  animation: toastIn 620ms cubic-bezier(0.22, 0.61, 0.36, 1) 700ms both;
  transition: opacity 300ms ease, transform 300ms ease;

  /* Some enquanto o menu lateral está aberto (evita sobreposição) */
  ${({ $hidden }) =>
    $hidden &&
    `
    animation: none;
    opacity: 0;
    pointer-events: none;
    transform: translate(-50%, 18px);
  `}

  ${({ $closing }) =>
    $closing &&
    `
    opacity: 0;
    transform: translate(-50%, 18px);
  `}

  @keyframes toastIn {
    from {
      opacity: 0;
      transform: translate(-50%, 26px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }
  }

  ${media.sm} {
    left: auto;
    right: clamp(18px, 4vw, 34px);
    /* Acima do FAB do WhatsApp para não sobrepor o botão */
    bottom: calc(86px + env(safe-area-inset-bottom, 0px));
    transform: none;

    ${({ $hidden }) =>
      $hidden &&
      `
      opacity: 0;
      transform: translateY(18px);
    `}

    ${({ $closing }) =>
      $closing &&
      `
      opacity: 0;
      transform: translateY(18px);
    `}

    @keyframes toastIn {
      from {
        opacity: 0;
        transform: translateY(26px) scale(0.97);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`

export const ToastCard = styled.aside`
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  padding-right: 42px;
  border-radius: ${theme.radii.md};
  background: ${theme.colors.forest};
  border: 1px solid rgba(200, 169, 106, 0.55);
  box-shadow: ${theme.shadows.deep};
  color: ${theme.colors.sand};
`

export const ToastCrests = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;

  img {
    display: block;
    width: 32px;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.45));
  }
`

export const ToastText = styled.span`
  display: block;
  min-width: 0;
  text-align: left;

  strong {
    display: block;
    font-family: ${theme.fonts.body};
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }

  span {
    display: block;
    margin-top: 4px;
    font-size: 0.8rem;
    line-height: 1.4;
    color: rgba(247, 244, 237, 0.9);
  }
`

export const ToastClose = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: rgba(247, 244, 237, 0.12);
  color: ${theme.colors.sand};
  font-size: 1rem;
  line-height: 1;
  cursor: pointer;
  transition: background ${theme.motion.fast}, color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.gold};
    color: ${theme.colors.forest};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.goldSoft};
    outline-offset: 2px;
  }
`

