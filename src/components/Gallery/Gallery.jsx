import { FaArrowRight, FaPlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { IMAGES } from '../../data/images.js'
import Reveal from '../Reveal/Reveal.jsx'
import './Gallery.css'

const ROW_TWO = [
  { src: IMAGES.galleryGalleryWall, alt: 'Ruang tamu dengan dinding galeri foto' },
  { src: IMAGES.galleryLivingBright, alt: 'Ruang tamu terang dengan tanaman' },
]

const ROW_THREE = [
  { src: IMAGES.galleryBlueSofa, alt: 'Ruang tamu dengan sofa dan dinding biru' },
  { src: IMAGES.galleryShelfDecor, alt: 'Rak dinding dengan dekorasi tanaman' },
  { src: IMAGES.galleryDiningStairs, alt: 'Ruang makan dengan tangga interior' },
]

function Gallery() {
  return (
    <section className="section section-cream gallery">
      <div className="container">
        <Reveal as="div" className="gallery-heading">
          <p className="eyebrow">Galeri Ruangan Apartemen Terbaik</p>
          <h2>Galeri Apartemen Di Indonesia</h2>
        </Reveal>

        <div className="gallery-row gallery-row-feature">
          <Reveal className="gallery-item gallery-feature" direction="up">
            <img src={IMAGES.galleryModernKitchen} alt="Dapur dan ruang tamu modern" />
            <div className="gallery-feature-overlay">
              <h3>Ruangan yang modern</h3>
              <p>tersedia fasilitas yang memadai, memudahkan kegiatan anda</p>
            </div>
            <button type="button" className="gallery-play" aria-label="Putar video">
              <FaPlay />
            </button>
          </Reveal>

          {ROW_TWO.map((image, index) => (
            <Reveal className="gallery-item" key={image.alt} delay={0.1 * (index + 1)}>
              <img src={image.src} alt={image.alt} />
            </Reveal>
          ))}
        </div>

        <div className="gallery-row gallery-row-basic">
          {ROW_THREE.map((image, index) => (
            <Reveal className="gallery-item" key={image.alt} delay={0.08 * index}>
              <img src={image.src} alt={image.alt} />
            </Reveal>
          ))}
        </div>

        <div className="services-footer-link">
          <span>Lihat Ruangan Lainnya</span>
          <Link to="/apartments" className="link-arrow">
            Lihat Selengkapnya <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Gallery
