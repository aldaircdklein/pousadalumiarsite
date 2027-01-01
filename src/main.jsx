import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from 'styled-components'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import theme, { GlobalStyle } from './styles/theme.jsx'

// Resolve a página a partir do arquivo HTML de entrada (build multipágina)
const page = document.documentElement.dataset.page

/**
 * Conversões do Google Ads (tag AW-800067962 instalada nos HTMLs).
 * O rótulo de cada ação fica em Google Ads → Metas → Conversões → ação →
 * "Adicionar código ao site" (formato `AbCdEfGhIj`).
 * Enquanto o rótulo estiver vazio, o clique é enviado apenas como evento de
 * análise (`whatsapp_click` / `phone_click`), sem contar como conversão.
 */
const GOOGLE_ADS_ID = 'AW-800067962'
const WHATSAPP_CONVERSION_LABEL = '3aSfCI-Z0dkdEPqiwP0C'
const PHONE_CONVERSION_LABEL = ''

const trackConversion = (eventName, label) => {
  if (typeof window.gtag !== 'function') return
  // beacon: garante o envio do hit mesmo quando o clique navega para fora da página
  const options = { transport_type: 'beacon' }
  if (label) {
    window.gtag('event', 'conversion', { ...options, send_to: `${GOOGLE_ADS_ID}/${label}` })
    return
  }
  window.gtag('event', eventName, { ...options, send_to: GOOGLE_ADS_ID })
}

// Cliques em links de WhatsApp e telefone (âncoras com href em todo o site)
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a[href]')
  if (!link) return
  const href = link.getAttribute('href') || ''
  if (/api\.whatsapp\.com|wa\.me/i.test(href)) {
    trackConversion('whatsapp_click', WHATSAPP_CONVERSION_LABEL)
  } else if (/^tel:/i.test(href)) {
    trackConversion('phone_click', PHONE_CONVERSION_LABEL)
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <BrowserRouter>
        <App page={page} />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
)
