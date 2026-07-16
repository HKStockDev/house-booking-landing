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

const QUICK_LINKS = ['Home', 'About Us', 'Check-in Check-out', 'Layanan', 'Blog']
const SITE_LINKS = [
  'Syarat dan ketentuan',
  'Disclaimer',
  'Hubungi kami',
  'GDPR',
  'Aturan pemakaian',
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <span className="brand-mark">H</span>
            HOUSE.
          </a>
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
              <li key={link}>
                <a href="#home">
                  <FaChevronRight /> {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Site Links</h4>
          <ul>
            {SITE_LINKS.map((link) => (
              <li key={link}>
                <a href="#home">
                  <FaChevronRight /> {link}
                </a>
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
