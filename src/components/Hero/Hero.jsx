import { FaPlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import { IMAGES } from '../../data/images.js'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-media">
        <img src={IMAGES.heroBedroom} alt="Kamar apartemen modern dengan dekorasi hangat" />
      </div>
      <div className="hero-overlay" />

      <div className="hero-foreground">
        <Header />

        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow">Tempatnya Sewa Apartemen Terbaik Di Indonesia</p>
          <h1 className="hero-title">
            Ayo, <span className="text-tan">Cari</span> Apartemen Impian{' '}
            <span className="text-tan">Anda</span> Disini..
          </h1>
          <p className="hero-subtitle">
            Rumah Impian Anda, Hanya Satu Klik Jauhnya: Temukan Kenyamanan dalam
            Setiap Apartemen Di Indonesia.
          </p>
          <div className="hero-actions">
            <a href="#services" className="btn btn-primary">
              Lihat Selengkapnya
            </a>
            <Link to="/apartments" className="btn btn-light">
              Sewa Sekarang
            </Link>
          </div>
        </div>

        <button type="button" className="hero-play" aria-label="Putar video">
          <FaPlay />
        </button>
      </div>
    </section>
  )
}

export default Hero
