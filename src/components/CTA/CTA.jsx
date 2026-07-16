import { Link } from 'react-router-dom'
import { IMAGES } from '../../data/images.js'
import './CTA.css'

function CTA() {
  return (
    <section className="section-cream cta-section">
      <div className="container">
        <div className="cta-banner">
          <img src={IMAGES.ctaBanner} alt="Ruang tamu apartemen mewah" />
          <div className="cta-overlay" />
          <div className="dot-grid cta-dots cta-dots-top" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="dot-grid cta-dots cta-dots-bottom" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <div className="cta-content">
            <h2>Tempati Apartemen Terbaik Sesuai Impian Anda</h2>
            <p>Tersedia banyak sekali apartemen terbaik yang siap anda tempati</p>
            <Link to="/apartments" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
