import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa'
import { IMAGES } from '../../data/images.js'
import Reveal from '../Reveal/Reveal.jsx'
import './About.css'

const GALLERY_IMAGES = [
  { src: IMAGES.aboutLivingOrange, alt: 'Ruang tamu dengan sofa oranye' },
  { src: IMAGES.aboutLivingGallery, alt: 'Ruang tamu modern minimalis' },
  { src: IMAGES.aboutLivingPlant, alt: 'Ruang duduk dengan dekorasi tanaman' },
]

function About() {
  return (
    <section className="section section-cream about" id="about">
      <div className="container">
        <div className="about-heading-row">
          <Reveal direction="right">
            <p className="eyebrow">Layanan Kami</p>
            <h2 className="about-title">
              Apartemen impian dan
              <br />
              ruangan yang modern.
            </h2>
          </Reveal>
          <Reveal direction="left" delay={0.1} className="about-heading-link-wrap">
            <a href="#services" className="link-arrow about-heading-link">
              Lihat Selengkapnya <FaArrowRight />
            </a>
          </Reveal>
        </div>

        <div className="about-row">
          <Reveal className="about-quote" delay={0.05}>
            <FaQuoteLeft className="about-quote-icon" />
            <p className="about-quote-text">
              &ldquo;Layanan apartemen paling terbaik di Indonesia, suka banget..
              &rdquo;
            </p>
            <p className="about-quote-author">Najwa Shihab</p>
          </Reveal>

          {GALLERY_IMAGES.map((image, index) => (
            <Reveal
              className={`about-image about-image-${index}`}
              key={image.alt}
              delay={0.12 * (index + 1)}
            >
              <img src={image.src} alt={image.alt} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
