import { Routes, Route } from 'react-router-dom'
import { Navigate, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Landing from './pages/Landing.jsx'
import Reservas from './pages/Reservas.jsx'
import FotosPousada from './pages/FotosPousada.jsx'
import FotosLumiar from './pages/FotosLumiar.jsx'
import MaisFotos from './pages/MaisFotos.jsx'
import Videos from './pages/Videos.jsx'
import NotFound from './pages/NotFound.jsx'

/**
 * Mapeia o arquivo HTML de entrada para a rota inicial correspondente.
 * Garante que cada HTML estático renderize a página certa no primeiro paint
 * (build multipágina, mantendo as URLs já indexadas).
 */
const INITIAL_PATH = {
  index: '/',
  landing: '/landing.html',
  reservas: '/reserva.html',
  fotospousada: '/fotospousada.html',
  fotoslumiar: '/fotoslumiar.html',
  maisfotos: '/maisfotos.html',
  videospousada: '/videospousada.html'
}

function InitialGuard({ page, children }) {
  const location = useLocation()
  const expected = INITIAL_PATH[page] || '/'

  // Na primeira renderização, se a URL não corresponde ao HTML de entrada,
  // redireciona para a rota correta daquele documento.
  if (location.pathname === '/' && expected !== '/') {
    return <Navigate to={expected} replace />
  }

  return children
}

export default function App({ page }) {
  return (
    <InitialGuard page={page}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/landing.html" element={<Landing />} />
          <Route path="/reserva.html" element={<Reservas />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/fotospousada.html" element={<FotosPousada />} />
          <Route path="/fotoslumiar.html" element={<FotosLumiar />} />
          <Route path="/maisfotos.html" element={<MaisFotos />} />
          <Route path="/videospousada.html" element={<Videos />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </InitialGuard>
  )
}
