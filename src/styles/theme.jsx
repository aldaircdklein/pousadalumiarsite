import { createGlobalStyle } from 'styled-components'

/**
 * Design tokens da Pousada Lumiar.
 * Paleta: verde-mata profundo + dourado champanhe + areia.
 */
export const theme = {
  colors: {
    forest: '#12211b',
    forestSoft: '#1b3129',
    moss: '#2f5142',
    gold: '#c8a96a',
    goldSoft: '#e3d3ae',
    sand: '#f7f4ed',
    sandDeep: '#ebe3d5',
    ink: '#1f2724',
    body: '#4c5852',
    muted: '#7c8a83',
    white: '#ffffff',
    overlay: 'rgba(10, 20, 16, 0.55)'
  },
  fonts: {
    display: "'Cormorant Garamond', 'Times New Roman', serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
  },
  breakpoints: {
    xs: '380px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px'
  },
  radii: {
    sm: '8px',
    md: '14px',
    lg: '22px',
    pill: '999px'
  },
  shadows: {
    soft: '0 8px 24px -12px rgba(18, 33, 27, 0.25)',
    medium: '0 18px 40px -20px rgba(18, 33, 27, 0.35)',
    deep: '0 32px 70px -30px rgba(18, 33, 27, 0.55)'
  },
  motion: {
    fast: '180ms cubic-bezier(.22,.61,.36,1)',
    base: '320ms cubic-bezier(.22,.61,.36,1)',
    slow: '640ms cubic-bezier(.22,.61,.36,1)'
  },
  layout: {
    maxWidth: '1180px',
    gutter: 'clamp(16px, 4vw, 40px)'
  }
}

/** Helper de media query mobile-first. */
export const media = {
  xs: `@media (min-width: ${theme.breakpoints.xs})`,
  sm: `@media (min-width: ${theme.breakpoints.sm})`,
  md: `@media (min-width: ${theme.breakpoints.md})`,
  lg: `@media (min-width: ${theme.breakpoints.lg})`,
  xl: `@media (min-width: ${theme.breakpoints.xl})`,
  reduceMotion: '@media (prefers-reduced-motion: reduce)'
}

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    padding: 0;
    font-family: ${theme.fonts.body};
    font-size: 16px;
    line-height: 1.65;
    color: ${theme.colors.body};
    background: ${theme.colors.sand};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  body.is-locked {
    overflow: hidden;
  }

  h1, h2, h3, h4, h5 {
    margin: 0 0 0.5em;
    font-family: ${theme.fonts.display};
    font-weight: 600;
    line-height: 1.15;
    color: ${theme.colors.forest};
    letter-spacing: -0.01em;
  }

  h1 { font-size: clamp(2.1rem, 6vw, 3.75rem); }
  h2 { font-size: clamp(1.7rem, 4.4vw, 2.6rem); }
  h3 { font-size: clamp(1.3rem, 3vw, 1.6rem); }

  p {
    margin: 0 0 1rem;
  }

  a {
    color: ${theme.colors.moss};
    text-decoration: none;
    transition: color ${theme.motion.fast};
  }

  a:hover,
  a:focus-visible {
    color: ${theme.colors.gold};
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: 0;
    background: none;
    color: inherit;
  }

  iframe {
    border: 0;
    display: block;
  }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${theme.colors.gold};
    outline-offset: 3px;
    border-radius: 4px;
  }

  ::selection {
    background: ${theme.colors.gold};
    color: ${theme.colors.forest};
  }

  ${media.reduceMotion} {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }

  /* Leitor de tela / skip link */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`

export default theme
