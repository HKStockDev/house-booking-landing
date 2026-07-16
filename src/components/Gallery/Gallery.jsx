import { FaArrowRight, FaPlay } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { IMAGES } from '../../data/images.js'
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
        <div className="gallery-heading">
          <p className="eyebrow">Galeri Ruangan Apartemen Terbaik</p>
          <h2>Galeri Apartemen Di Indonesia</h2>
        </div>

        <div className="gallery-row gallery-row-feature">
          <div className="gallery-item gallery-feature">
            <img src={IMAGES.galleryModernKitchen} alt="Dapur dan ruang tamu modern" />
            <div className="gallery-feature-overlay">
              <h3>Ruangan yang modern</h3>
              <p>tersedia fasilitas yang memadai, memudahkan kegiatan anda</p>
            </div>
            <button type="button" className="gallery-play" aria-label="Putar video">
              <FaPlay />
            </button>
          </div>

          {ROW_TWO.map((image) => (
            <div className="gallery-item" key={image.alt}>
              <img src={image.src} alt={image.alt} />
            </div>
          ))}
        </div>

        <div className="gallery-row gallery-row-basic">
          {ROW_THREE.map((image) => (
            <div className="gallery-item" key={image.alt}>
              <img src={image.src} alt={image.alt} />
            </div>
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
