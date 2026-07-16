import { FaArrowRight, FaPlay, FaStar } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { IMAGES, AVATARS } from '../../data/images.js'
import Reveal from '../Reveal/Reveal.jsx'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    quote: 'Suka banget sama layanan disini. sampe nemu apartemen impian aku',
    name: 'Mr. John Doe',
    role: 'Mr. John Doe',
    avatar: AVATARS.johnDoe1,
  },
  {
    quote:
      'Sangat elegan, modern, nyaman. pokonya the best banget pake layanan buat cari apartemen disini.',
    name: 'Mr. John Doe',
    role: 'Mr. John Doe',
    avatar: AVATARS.johnDoe2,
  },
]

function Testimonials() {
  return (
    <section className="section section-dark testimonials">
      <div className="container">
        <div className="testimonials-heading">
          <div>
            <p className="eyebrow">Apa Yang Mereka Katakan</p>
            <h2>Testimoni Pengunjung Kami</h2>
          </div>
          <div className="dot-grid" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
          <Link to="/contact" className="link-arrow">
            See All Reviews <FaArrowRight />
          </Link>
        </div>

        <Reveal as="div" className="testimonials-media" direction="up">
          <img src={IMAGES.testimonialLiving} alt="Ruang tamu apartemen dengan sofa putih" />
          <button type="button" className="testimonials-play" aria-label="Putar video">
            <FaPlay />
          </button>

          <div className="testimonial-cards">
            {TESTIMONIALS.map((testimonial, index) => (
              <Reveal
                className="testimonial-card"
                key={testimonial.quote}
                delay={0.15 * (index + 1)}
                direction="right"
              >
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <img src={testimonial.avatar} alt={testimonial.name} />
                  <div>
                    <p className="testimonial-name">{testimonial.name}</p>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Testimonials
