import { FaAward, FaRegCalendarAlt, FaArrowRight } from 'react-icons/fa'
import { PiCompassToolLight, PiHouseLineLight, PiPaintRollerLight } from 'react-icons/pi'
import { Link } from 'react-router-dom'
import { IMAGES } from '../../data/images.js'
import Reveal from '../Reveal/Reveal.jsx'
import './Services.css'

const FEATURES = [
  {
    icon: <FaAward />,
    text: 'No.1 Layanan Apartemen Terbaik Di Indonesia',
  },
  {
    icon: <FaRegCalendarAlt />,
    text: '15 Tahun Lebih Kami Bersedia Layani Anda',
  },
]

const SERVICE_CARDS = [
  {
    icon: <PiCompassToolLight />,
    title: 'Apartemen Terbaik',
    description: 'Memberikan list apartemen terbaik di seluruh Indonesia',
    dark: true,
  },
  {
    icon: <PiHouseLineLight />,
    title: 'Ruangan Modern',
    description: 'Memberikan kamar yang modern dan sesuai dengan impian anda',
    dark: false,
  },
  {
    icon: <PiPaintRollerLight />,
    title: 'Fasilitas Lengkap',
    description: 'Menyediakan semua fasilitas yang mendukung dan memadai',
    dark: false,
  },
]

function Services() {
  return (
    <section className="section section-cream services" id="services">
      <div className="container">
        <div className="service-highlight">
          <Reveal className="service-highlight-media" direction="right">
            <img
              className="media-back"
              src={IMAGES.serviceKitchen}
              alt="Dapur apartemen modern"
            />
            <img
              className="media-front"
              src={IMAGES.serviceStaircase}
              alt="Tangga interior apartemen"
            />
            <div className="media-badge">
              <p>
                99<span>%</span>
              </p>
              <span>Customer Suka</span>
            </div>
          </Reveal>

          <Reveal className="service-highlight-content" direction="left" delay={0.1}>
            <p className="eyebrow">Layanan Terbaik</p>
            <h2>Kami Berikan Apartemen dan Layanan Terbaik</h2>
            <p className="service-highlight-text">
              Memberikan layanan terbaik sampai anda mendapatkan apartemen
              sesuai dengan impian
            </p>

            <ul className="service-highlight-features">
              {FEATURES.map((feature) => (
                <li key={feature.text}>
                  <span className="feature-icon">{feature.icon}</span>
                  {feature.text}
                </li>
              ))}
            </ul>

            <Link to="/apartments" className="btn btn-primary">
              Lihat Selengkapnya <FaArrowRight />
            </Link>
          </Reveal>
        </div>

        <div className="services-cards-heading">
          <div className="dot-grid" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <Reveal as="p" className="eyebrow">
            Layanan Yang Kami Berikan
          </Reveal>
          <Reveal as="h2" delay={0.08}>
            Layanan Yang Mendukung
          </Reveal>
        </div>

        <div className="services-cards">
          {SERVICE_CARDS.map((card, index) => (
            <Reveal
              as="div"
              className={`service-card ${card.dark ? 'service-card-dark' : ''}`}
              key={card.title}
              delay={index * 0.12}
            >
              <span className="service-card-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <Link to="/apartments" className="btn btn-primary btn-sm">
                Lihat Selengkapnya <FaArrowRight />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="services-footer-link">
          <span>Lihat Seluruh Layanan</span>
          <Link to="/apartments" className="link-arrow">
            Lihat Selengkapnya <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services
