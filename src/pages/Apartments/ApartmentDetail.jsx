import { Link, Navigate, useParams } from 'react-router-dom'
import {
  FaMapMarkerAlt,
  FaStar,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaCheckCircle,
  FaArrowLeft,
} from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { APARTMENTS, getApartmentBySlug, formatRupiah } from '../../data/apartments.js'
import './ApartmentDetail.css'

const AMENITIES = [
  'WiFi Kecepatan Tinggi',
  'Keamanan 24 Jam',
  'Kolam Renang',
  'Gym & Fitness Center',
  'Area Parkir Luas',
  'Dapur Lengkap',
  'AC Di Setiap Ruangan',
  'Akses Bebas Laundry',
]

function ApartmentDetail() {
  const { slug } = useParams()
  const apartment = getApartmentBySlug(slug)

  if (!apartment) {
    return <Navigate to="/apartments" replace />
  }

  const related = APARTMENTS.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <PageShell>
      <PageBanner eyebrow={apartment.location} title={apartment.name} breadcrumb={apartment.name} />

      <section className="section section-cream apartment-detail">
        <div className="container apartment-detail-grid">
          <Reveal as="div" className="apartment-detail-main" direction="right">
            <div className="apartment-detail-image">
              <img src={apartment.image} alt={apartment.name} />
              <span className="apartment-detail-tag">{apartment.tag}</span>
            </div>

            <div className="apartment-detail-meta">
              <span>
                <FaBed /> {apartment.beds} Kamar Tidur
              </span>
              <span>
                <FaBath /> {apartment.baths} Kamar Mandi
              </span>
              <span>
                <FaRulerCombined /> {apartment.area} m²
              </span>
              <span className="apartment-detail-rating">
                <FaStar /> {apartment.rating} Rating
              </span>
            </div>

            <h2>Deskripsi</h2>
            <p className="apartment-detail-text">
              {apartment.name} adalah pilihan hunian ideal di {apartment.location},
              dirancang untuk memberikan kenyamanan maksimal bagi penghuninya. Unit
              ini menawarkan tata ruang yang efisien, pencahayaan alami yang
              melimpah, dan akses mudah ke pusat kota, transportasi umum, serta
              pusat perbelanjaan.
            </p>
            <p className="apartment-detail-text">
              Dikelola langsung oleh tim HOUSE, setiap penyewa akan mendapatkan
              layanan konsultasi gratis, dukungan pindahan, serta garansi
              kenyamanan selama masa sewa berlangsung.
            </p>

            <h2>Fasilitas</h2>
            <ul className="apartment-detail-amenities">
              {AMENITIES.map((amenity) => (
                <li key={amenity}>
                  <FaCheckCircle /> {amenity}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="aside" className="apartment-detail-sidebar" direction="left" delay={0.1}>
            <div className="apartment-detail-price-card">
              <p className="apartment-detail-price">
                {formatRupiah(apartment.price)}
                <span>/bulan</span>
              </p>
              <Link to="/contact" className="btn btn-primary apartment-detail-cta">
                Sewa Sekarang
              </Link>
              <Link to="/apartments" className="link-arrow apartment-detail-back">
                <FaArrowLeft /> Kembali Ke Daftar Apartemen
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-cream apartment-detail-related">
        <div className="container">
          <Reveal as="div" className="apartments-list-heading">
            <p className="eyebrow">Mungkin Anda Suka</p>
            <h2>Apartemen Lainnya</h2>
          </Reveal>

          <div className="apartment-detail-related-grid">
            {related.map((item, index) => (
              <Reveal as="article" className="apartment-card" key={item.slug} delay={index * 0.1}>
                <div className="apartment-card-image">
                  <img src={item.image} alt={item.name} />
                  <span className="apartment-card-tag">{item.tag}</span>
                </div>
                <div className="apartment-card-body">
                  <div className="apartment-card-top">
                    <h3>{item.name}</h3>
                    <span className="apartment-card-rating">
                      <FaStar /> {item.rating}
                    </span>
                  </div>
                  <p className="apartment-card-location">
                    <FaMapMarkerAlt /> {item.location}
                  </p>
                  <div className="apartment-card-footer">
                    <p className="apartment-card-price">
                      {formatRupiah(item.price)}
                      <span>/bulan</span>
                    </p>
                    <Link to={`/apartments/${item.slug}`} className="btn btn-primary btn-sm">
                      Lihat Detail
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default ApartmentDetail
