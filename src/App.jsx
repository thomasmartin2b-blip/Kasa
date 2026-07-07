import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Logement from './pages/Logement'
import APropos from './pages/APropos'
import NotFound from './pages/NotFound'

function App() {
  const location = useLocation()
  const isLogementPage = location.pathname.startsWith('/logement/')
  const isAProposPage = location.pathname === '/apropos'

  return (
    <>
    <Header/>
      <main style={{ flex: 1 }}>
          <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/logement/:id" element={<Logement />} />
              <Route path="/apropos" element={<APropos />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/404" />} />
          </Routes>
      </main>
    <Footer className={isLogementPage || isAProposPage ? 'footer--compact' : ''}/>
</>
  )
}

export default App