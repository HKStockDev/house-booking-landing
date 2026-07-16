import { FaPlay, FaQuoteLeft, FaCheckCircle } from 'react-icons/fa'
import { PiShieldCheckLight, PiListChecksLight, PiChatCircleTextLight } from 'react-icons/pi'
import { motion } from 'framer-motion'
import { IMAGES } from '../../data/images.js'
import Reveal from '../Reveal/Reveal.jsx'
import './WhyUs.css'

const HIGHLIGHTS = [
  {
    icon: <PiShieldCheckLight />,
    title: 'Garansi Layanan',
    description: 'Mendapatkan keamanan',
  },
  {
    icon: <PiListChecksLight />,
    title: 'List Apartemen Terbaik',
    description: 'Apartemen terbaik di Indonesia',
  },
  {
    icon: <PiChatCircleTextLight />,
    title: 'Free Consultation',
    description: 'Tersedia konsultasi terbaik',
  },
]

const CHECKLIST = [
  '24 Hours Consultation',
  'Certification Team',
  'More Office Branch',
  'Best Work Result',
]

function WhyUs() {
  return (
    <section className="section section-dark why-us">
      <div className="container">
        <div className="why-us-grid">
          <Reveal as="div" className="why-us-main" direction="right">
            <div className="dot-grid why-us-dots" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} />
              ))}
            </div>
            <p className="eyebrow">Kenapa Harus Gunakan Layanan Kami</p>
            <h2 className="why-us-title">
              Kami Memberikan Hasil Layanan Terbaik Untuk Apartemen Anda
            </h2>

            <div className="why-us-body">
              <div className="why-us-media">
                <img src={IMAGES.whyUsLiving} alt="Ruang tamu apartemen dengan lengkungan jendela" />
                <button type="button" className="why-us-play" aria-label="Putar video">
                  <FaPlay />
                </button>
              </div>

              <ul className="why-us-list">
                {HIGHLIGHTS.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="why-us-list-icon">{item.icon}</span>
                    <div>
                      <p className="why-us-list-title">{item.title}</p>
                      <p className="why-us-list-desc">{item.description}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="div" className="why-us-quote" direction="left" delay={0.15}>
            <FaQuoteLeft className="why-us-quote-icon" />
            <p className="why-us-quote-title">
              &ldquo;Fasilitas memadai tempat yang modern&rdquo;
            </p>
            <p className="why-us-quote-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <ul className="why-us-checklist">
              {CHECKLIST.map((item) => (
                <li key={item}>
                  <FaCheckCircle /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
