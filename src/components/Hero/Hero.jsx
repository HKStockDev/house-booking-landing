import { FaPlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../Header/Header.jsx'
import { IMAGES } from '../../data/images.js'
import './Hero.css'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-media"
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={IMAGES.heroBedroom} alt="Kamar apartemen modern dengan dekorasi hangat" />
      </motion.div>
      <div className="hero-overlay" />

      <div className="hero-foreground">
        <Header />

        <motion.div
          className="container hero-content"
          initial="hidden"
          animate="visible"
          variants={container}
        >
          <motion.p className="eyebrow hero-eyebrow" variants={item}>
            Tempatnya Sewa Apartemen Terbaik Di Indonesia
          </motion.p>
          <motion.h1 className="hero-title" variants={item}>
            Ayo, <span className="text-tan">Cari</span> Apartemen Impian{' '}
            <span className="text-tan">Anda</span> Disini..
          </motion.h1>
          <motion.p className="hero-subtitle" variants={item}>
            Rumah Impian Anda, Hanya Satu Klik Jauhnya: Temukan Kenyamanan dalam
            Setiap Apartemen Di Indonesia.
          </motion.p>
          <motion.div className="hero-actions" variants={item}>
            <a href="#services" className="btn btn-primary">
              Lihat Selengkapnya
            </a>
            <Link to="/apartments" className="btn btn-light">
              Sewa Sekarang
            </Link>
          </motion.div>
        </motion.div>

        <motion.button
          type="button"
          className="hero-play"
          aria-label="Putar video"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaPlay />
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
