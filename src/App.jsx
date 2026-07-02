import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import Logement from './pages/Logement'
import APropos from './pages/APropos'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/logement/:id" element={<Logement />} />
        <Route path="/apropos" element={<APropos />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" />} />   
      </Routes>
      <Footer/>
    </>
  )
}

export default App