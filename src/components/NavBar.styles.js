import styled from 'styled-components'
import { Link, NavLink } from 'react-router-dom'
import { media, theme } from '../styles/theme.jsx'

export const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 90;
  isolation: isolate;
  background: ${({ $elevated }) => ($elevated ? 'rgba(18, 33, 27, 0.96)' : 'rgba(18, 33, 27, 0.82)')};
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  border-bottom: 1px solid rgba(200, 169, 106, 0.22);
  transition: background ${theme.motion.base}, box-shadow ${theme.motion.base};
  box-shadow: ${({ $elevated }) => ($elevated ? '0 14px 34px -26px rgba(0,0,0,.9)' : 'none')};
`

export const Inner = styled.div`
  max-width: ${theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${theme.layout.gutter};
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  ${media.lg} {
    height: 76px;
  }
`

export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  img {
    width: 38px;
    height: 38px;
    object-fit: contain;
    border-radius: 50%;
    background: rgba(247, 244, 237, 0.08);
    padding: 2px;
  }

  strong {
    display: block;
    font-family: ${theme.fonts.display};
    font-size: 1.15rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    color: ${theme.colors.sand};
    text-transform: uppercase;
    line-height: 1.05;
    white-space: nowrap;
  }

  span {
    display: block;
    font-size: 0.58rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }

  &:hover strong {
    color: ${theme.colors.gold};
  }

  ${media.lg} {
    img { width: 42px; height: 42px; }
    strong { font-size: 1.22rem; }
  }
`

export const Links = styled.nav`
  display: none;

  ${media.lg} {
    display: flex;
    align-items: center;
    gap: clamp(8px, 1.2vw, 20px);
    margin-left: auto;
    margin-right: clamp(6px, 1vw, 16px);
  }
`

const navLinkCss = `
  position: relative;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(247, 244, 237, 0.82);
  padding: 8px 0;
  white-space: nowrap;
  transition: color ${theme.motion.fast};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 2px;
    width: 0;
    height: 1px;
    background: ${theme.colors.gold};
    transition: width ${theme.motion.base};
  }

  &:hover,
  &.active {
    color: ${theme.colors.goldSoft};
  }

  &:hover::after,
  &.active::after {
    width: 100%;
  }
`

export const DesktopLink = styled(NavLink)`
  ${navLinkCss}
`

export const DesktopCta = styled(Link)`
  display: none;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: ${theme.radii.pill};
  background: linear-gradient(120deg, ${theme.colors.gold}, #b8974f);
  color: ${theme.colors.forest} !important;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  box-shadow: 0 10px 24px -14px rgba(200, 169, 106, 0.9);
  transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast};

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 16px 30px -14px rgba(200, 169, 106, 0.95);
  }

  ${media.md} {
    display: inline-flex;
  }
`

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`

export const PhoneLink = styled.a`
  display: none;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  color: rgba(247, 244, 237, 0.86);

  ${media.xl} {
    display: inline-flex;
  }
`

export const Burger = styled.button`
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(200, 169, 106, 0.4);
  background: rgba(247, 244, 237, 0.06);
  transition: background ${theme.motion.fast};

  span {
    display: block;
    width: 20px;
    height: 1.6px;
    background: ${theme.colors.sand};
    border-radius: 2px;
    transition: transform ${theme.motion.base}, opacity ${theme.motion.fast};
  }

  ${({ $open }) =>
    $open &&
    `
      span:nth-child(1) { transform: translateY(6.6px) rotate(45deg); }
      span:nth-child(2) { opacity: 0; }
      span:nth-child(3) { transform: translateY(-6.6px) rotate(-45deg); }
    `}

  ${media.lg} {
    display: none;
  }
`

/* ---------- Menu mobile: aba lateral (drawer) ---------- */

/** Scrim escuro atrás da aba — fecha ao clicar. */
export const Scrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 94;
  background: rgba(8, 16, 13, 0.62);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity ${theme.motion.base};

  ${media.lg} {
    display: none;
  }
`

/** Painel lateral que desliza da direita. */
export const Drawer = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 96;
  display: flex;
  flex-direction: column;
  width: min(86vw, 340px);
  height: 100%;
  max-height: 100dvh;
  padding: 18px 22px calc(24px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(200deg, ${theme.colors.forest} 0%, ${theme.colors.forestSoft} 100%);
  border-left: 1px solid rgba(200, 169, 106, 0.32);
  box-shadow: -24px 0 60px -30px rgba(0, 0, 0, 0.85);
  overflow-y: auto;
  overscroll-behavior: contain;
  transform: translateX(${({ $open }) => ($open ? '0' : '100%')});
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: transform ${theme.motion.base}, visibility ${theme.motion.base};

  ${media.lg} {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`

export const DrawerHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(200, 169, 106, 0.22);
  flex-shrink: 0;

  strong {
    display: block;
    font-family: ${theme.fonts.display};
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${theme.colors.sand};
  }

  span {
    display: block;
    margin-top: 2px;
    font-size: 0.56rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: ${theme.colors.gold};
  }
`

export const DrawerClose = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(200, 169, 106, 0.4);
  background: rgba(247, 244, 237, 0.06);
  color: ${theme.colors.sand};
  cursor: pointer;
  transition: background ${theme.motion.fast}, color ${theme.motion.fast},
    border-color ${theme.motion.fast};

  &:hover {
    background: ${theme.colors.gold};
    border-color: ${theme.colors.gold};
    color: ${theme.colors.forest};
  }

  &:focus-visible {
    outline: 2px solid ${theme.colors.goldSoft};
    outline-offset: 2px;
  }
`

export const DrawerList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 10px 0 0;
`

export const DrawerItem = styled.li`
  border-bottom: 1px solid rgba(200, 169, 106, 0.14);

  &:last-child {
    border-bottom: 0;
  }

  a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-height: 48px;
    padding: 12px 4px;
    font-family: ${theme.fonts.display};
    font-size: 1.12rem;
    color: ${theme.colors.sand};
    transition: color ${theme.motion.fast}, padding-left ${theme.motion.fast};
  }

  a svg {
    color: rgba(200, 169, 106, 0.5);
    transition: transform ${theme.motion.fast}, color ${theme.motion.fast};
  }

  a:hover,
  a:focus-visible,
  a.active {
    color: ${theme.colors.gold};
    padding-left: 8px;

    svg {
      color: ${theme.colors.gold};
      transform: translateX(3px);
    }
  }
`

export const MobileFoot = styled.div`
  margin-top: auto;
  padding-top: 22px;
  display: grid;
  gap: 10px;
  flex-shrink: 0;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 46px;
    padding: 13px;
    border-radius: ${theme.radii.pill};
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    transition: transform ${theme.motion.fast}, box-shadow ${theme.motion.fast},
      background ${theme.motion.fast};
  }

  a:hover {
    transform: translateY(-2px);
  }
`

export const MobileWhats = styled.a`
  background: linear-gradient(120deg, ${theme.colors.gold}, #b8974f);
  color: ${theme.colors.forest} !important;
  box-shadow: 0 14px 28px -16px rgba(200, 169, 106, 0.95);
`

export const MobileCall = styled.a`
  border: 1px solid rgba(200, 169, 106, 0.45);
  color: ${theme.colors.goldSoft} !important;

  &:hover {
    background: rgba(200, 169, 106, 0.12);
  }
`

export const MobileAddress = styled.p`
  margin: 16px 0 0;
  font-size: 0.72rem;
  line-height: 1.6;
  text-align: center;
  color: rgba(247, 244, 237, 0.5);
  flex-shrink: 0;
`
