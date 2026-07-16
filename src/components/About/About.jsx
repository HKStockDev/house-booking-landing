import { FaArrowRight, FaQuoteLeft } from 'react-icons/fa'
import { IMAGES } from '../../data/images.js'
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
          <div>
            <p className="eyebrow">Layanan Kami</p>
            <h2 className="about-title">
              Apartemen impian dan
              <br />
              ruangan yang modern.
            </h2>
          </div>
          <a href="#services" className="link-arrow about-heading-link">
            Lihat Selengkapnya <FaArrowRight />
          </a>
        </div>

        <div className="about-row">
          <div className="about-quote">
            <FaQuoteLeft className="about-quote-icon" />
            <p className="about-quote-text">
              &ldquo;Layanan apartemen paling terbaik di Indonesia, suka banget..
              &rdquo;
            </p>
            <p className="about-quote-author">Najwa Shihab</p>
          </div>

          {GALLERY_IMAGES.map((image, index) => (
            <div className={`about-image about-image-${index}`} key={image.alt}>
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
