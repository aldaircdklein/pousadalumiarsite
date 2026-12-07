import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import NavBar from './NavBar.jsx'
import Footer from './Footer.jsx'
import WhatsAppFab from './WhatsAppFab.jsx'
import { media, theme } from '../styles/theme.jsx'

const Main = styled.main`
  display: block;
  min-height: 60vh;
`

const SkipLink = styled.a`
  position: absolute;
  top: -100px;
  left: 16px;
  z-index: 200;
  padding: 12px 20px;
  background: ${theme.colors.forest};
  color: ${theme.colors.goldSoft};
  border-radius: ${theme.radii.pill};
  font-size: 0.85rem;
  font-weight: 600;

  &:focus {
    top: 16px;
    color: ${theme.colors.goldSoft};
  }
`

export default function Layout() {
  const { pathname } = useLocation()

  // Rola para o topo em cada navegação
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <>
      <SkipLink href="#conteudo">Ir para o conteúdo</SkipLink>
      <NavBar />
      <Main id="conteudo">
        <Outlet />
      </Main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
