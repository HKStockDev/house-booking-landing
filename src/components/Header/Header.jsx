import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaPhoneAlt,
  FaEnvelope,
  FaBars,
  FaTimes,
} from 'react-icons/fa'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Check In - Check Out', to: '/apartments' },
  { label: 'Blog', to: '/blog' },
]

function Header({ solid = false }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`site-header ${solid ? 'site-header--solid' : ''} ${
        scrolled ? 'site-header--scrolled' : ''
      }`}
    >
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-contact">
            <a href="mailto:hello@house.com" className="topbar-item">
              <FaEnvelope />
              <span>Hello@Email.com</span>
            </a>
            <a href="tel:+62123456789" className="topbar-item">
              <FaPhoneAlt />
              <span>( +62 ) 123 456 789</span>
            </a>
          </div>
          <div className="topbar-social">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Pinterest">
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">H</span>
            HOUSE.
          </Link>

          <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <Link to="/contact" className="btn btn-light">
              Get Started
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
