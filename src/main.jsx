import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from 'styled-components'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import theme, { GlobalStyle } from './styles/theme.jsx'

// Resolve a página a partir do arquivo HTML de entrada (build multipágina)
const page = document.documentElement.dataset.page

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
