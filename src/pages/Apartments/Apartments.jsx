import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaMapMarkerAlt,
  FaSearch,
  FaStar,
  FaBed,
  FaBath,
  FaRulerCombined,
} from 'react-icons/fa'
import { motion } from 'framer-motion'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { APARTMENTS, formatRupiah } from '../../data/apartments.js'
import './Apartments.css'

function Apartments() {
  const [location, setLocation] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')

  const filtered = useMemo(() => {
    const query = location.trim().toLowerCase()
    if (!query) return APARTMENTS
    return APARTMENTS.filter(
      (apartment) =>
        apartment.name.toLowerCase().includes(query) ||
        apartment.location.toLowerCase().includes(query)
    )
  }, [location])

  return (
    <PageShell>
      <PageBanner
        eyebrow="Temukan Hunian Impian"
        title="Check In - Check Out"
        breadcrumb="Apartemen"
      />

      <section className="apartments-search-wrap">
        <div className="container">
          <motion.form
            className="apartments-search"
            onSubmit={(event) => event.preventDefault()}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <label className="apartments-search-field">
              <span>Lokasi</span>
              <div className="apartments-search-input">
                <FaMapMarkerAlt />
                <input
                  type="text"
                  placeholder="Cari kota atau nama apartemen"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </div>
            </label>

            <label className="apartments-search-field">
              <span>Check In</span>
              <input
                type="date"
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
              />
            </label>

            <label className="apartments-search-field">
              <span>Check Out</span>
              <input
                type="date"
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
              />
            </label>

            <button type="submit" className="btn btn-primary apartments-search-btn">
              <FaSearch /> Cari Apartemen
            </button>
          </motion.form>
        </div>
      </section>

      <section className="section section-cream apartments-list">
        <div className="container">
          <Reveal as="div" className="apartments-list-heading">
            <p className="eyebrow">Pilihan Terbaik Untuk Anda</p>
            <h2>
              {filtered.length} Apartemen{' '}
              {location ? `ditemukan untuk "${location}"` : 'Tersedia'}
            </h2>
          </Reveal>

          {filtered.length === 0 ? (
            <p className="apartments-empty">
              Tidak ada apartemen yang cocok dengan pencarian Anda. Coba kata kunci lain.
            </p>
          ) : (
            <div className="apartments-grid">
              {filtered.map((apartment, index) => (
                <Reveal
                  as="article"
                  className="apartment-card"
                  key={apartment.slug}
                  delay={Math.min(index * 0.07, 0.35)}
                >
                  <div className="apartment-card-image">
                    <img src={apartment.image} alt={apartment.name} />
                    <span className="apartment-card-tag">{apartment.tag}</span>
                  </div>
                  <div className="apartment-card-body">
                    <div className="apartment-card-top">
                      <h3>{apartment.name}</h3>
                      <span className="apartment-card-rating">
                        <FaStar /> {apartment.rating}
                      </span>
                    </div>
                    <p className="apartment-card-location">
                      <FaMapMarkerAlt /> {apartment.location}
                    </p>

                    <div className="apartment-card-meta">
                      <span>
                        <FaBed /> {apartment.beds} Kamar
                      </span>
                      <span>
                        <FaBath /> {apartment.baths} K. Mandi
                      </span>
                      <span>
                        <FaRulerCombined /> {apartment.area}m²
                      </span>
                    </div>

                    <div className="apartment-card-footer">
                      <p className="apartment-card-price">
                        {formatRupiah(apartment.price)}
                        <span>/bulan</span>
                      </p>
                      <Link to={`/apartments/${apartment.slug}`} className="btn btn-primary btn-sm">
                        Lihat Detail
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  )
}

export default Apartments
