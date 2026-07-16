import { Link } from 'react-router-dom'
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaChevronRight,
} from 'react-icons/fa'
import './Footer.css'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Check-in Check-out', to: '/apartments' },
  { label: 'Layanan', to: '/#services' },
  { label: 'Blog', to: '/blog' },
]

const SITE_LINKS = [
  { label: 'Syarat dan ketentuan', to: '/terms' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'Hubungi kami', to: '/contact' },
  { label: 'GDPR', to: '/gdpr' },
  { label: 'Aturan pemakaian', to: '/usage-rules' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">H</span>
            HOUSE.
          </Link>
          <div className="footer-social">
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

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>
                  <FaChevronRight /> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Site Links</h4>
          <ul>
            {SITE_LINKS.map((link) => (
              <li key={link.label}>
                <Link to={link.to}>
                  <FaChevronRight /> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Tetap bersama kami</h4>
          <ul className="footer-contact">
            <li>
              <FaMapMarkerAlt /> Jakarta, Indonesia
            </li>
            <li>
              <FaEnvelope /> Hello@Email.com
            </li>
            <li>
              <FaPhoneAlt /> ( +62 ) 123 456 789
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>Copyright &copy; {new Date().getFullYear()} HOUSE. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
