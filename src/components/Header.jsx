import { NavLink } from 'react-router-dom'
import logo from '../assets/LOGO.png'
import '../styles/Header.scss'

function Header() {
  return (
    <header>
      <NavLink to="/">
        <img src={logo} alt="Kasa" />
      </NavLink>
      <nav>
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
          Accueil
        </NavLink>
        <NavLink to="/apropos" className={({ isActive }) => isActive ? 'active' : ''}>
          A Propos
        </NavLink>
      </nav>
    </header>
  )
}

export default Header