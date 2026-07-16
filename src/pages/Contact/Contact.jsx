import { useState } from 'react'
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaClock,
  FaPaperPlane,
} from 'react-icons/fa'
import { AnimatePresence, motion } from 'framer-motion'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import './Contact.css'

const CONTACT_INFO = [
  {
    icon: <FaMapMarkerAlt />,
    title: 'Alamat Kami',
    lines: ['Jl. Sudirman No. 45', 'Jakarta Selatan, Indonesia'],
  },
  {
    icon: <FaEnvelope />,
    title: 'Email Kami',
    lines: ['Hello@Email.com', 'Support@Email.com'],
  },
  {
    icon: <FaPhoneAlt />,
    title: 'Telepon Kami',
    lines: ['( +62 ) 123 456 789', '( +62 ) 987 654 321'],
  },
  {
    icon: <FaClock />,
    title: 'Jam Operasional',
    lines: ['Senin - Jumat: 08.00 - 20.00', 'Sabtu - Minggu: 09.00 - 17.00'],
  },
]

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <PageShell>
      <PageBanner eyebrow="Hubungi Kami" title="Ada Yang Bisa Kami Bantu?" breadcrumb="Contact" />

      <section className="section section-cream contact">
        <div className="container">
          <div className="contact-info-grid">
            {CONTACT_INFO.map((info, index) => (
              <Reveal as="div" className="contact-info-card" key={info.title} delay={index * 0.1}>
                <span className="contact-info-icon">{info.icon}</span>
                <h3>{info.title}</h3>
                {info.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </Reveal>
            ))}
          </div>

          <div className="contact-body">
            <Reveal className="contact-form-wrap" direction="right">
              <p className="eyebrow">Kirim Pesan</p>
              <h2>Tulis Pesan Untuk Kami</h2>
              <p className="contact-form-lead">
                Punya pertanyaan tentang apartemen atau layanan kami? Isi form di
                bawah ini dan tim kami akan segera menghubungi Anda.
              </p>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="contact-success"
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: 20 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Terima kasih! Pesan Anda telah terkirim, tim kami akan segera
                    menghubungi Anda.
                  </motion.div>
                )}
              </AnimatePresence>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <label>
                    <span>Nama Lengkap</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Nama Anda"
                    />
                  </label>
                  <label>
                    <span>Alamat Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="nama@email.com"
                    />
                  </label>
                </div>
                <label>
                  <span>Subjek</span>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Tentang apa pesan ini?"
                  />
                </label>
                <label>
                  <span>Pesan</span>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </label>
                <button type="submit" className="btn btn-primary contact-submit">
                  Kirim Pesan <FaPaperPlane />
                </button>
              </form>
            </Reveal>

            <Reveal className="contact-map" direction="left" delay={0.15}>
              <iframe
                title="Lokasi HOUSE"
                src="https://www.openstreetmap.org/export/embed.html?bbox=106.79%2C-6.30%2C106.85%2C-6.24&layer=mapnik"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default Contact
