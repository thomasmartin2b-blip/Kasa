import logo from '../assets/WHITELOGO.png'
import '../styles/Footer.scss'

function Footer({ className }) {
  return (
    <footer className={className}>
      <img src={logo} alt="Kasa" />
      <p>© 2020 Kasa. All<br className="mobile-break"/> rights reserved</p>
    </footer>
  )
}

export default Footer