import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { IMAGES } from '../../data/images.js'
import './CTA.css'

function CTA() {
  return (
    <section className="section-cream cta-section">
      <div className="container">
        <motion.div
          className="cta-banner"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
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
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
