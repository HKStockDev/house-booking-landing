import { Link } from 'react-router-dom'
import { FaArrowRight, FaBullseye, FaHandshake, FaHeart, FaShieldAlt } from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import CTA from '../../components/CTA/CTA.jsx'
import { IMAGES } from '../../data/images.js'
import './About.css'

const VALUES = [
  {
    icon: <FaShieldAlt />,
    title: 'Kepercayaan',
    description: 'Setiap unit diverifikasi langsung sebelum kami tampilkan ke calon penyewa.',
  },
  {
    icon: <FaHandshake />,
    title: 'Transparansi',
    description: 'Harga dan biaya disampaikan secara jelas tanpa biaya tersembunyi.',
  },
  {
    icon: <FaHeart />,
    title: 'Kenyamanan',
    description: 'Kami hanya merekomendasikan hunian yang benar-benar nyaman ditinggali.',
  },
  {
    icon: <FaBullseye />,
    title: 'Profesionalisme',
    description: 'Tim kami siap membantu Anda kapan saja dengan layanan yang responsif.',
  },
]

const TEAM = [
  { name: 'Dimas Pratama', role: 'Founder & CEO', avatar: 'https://i.pravatar.cc/300?img=13' },
  { name: 'Sarah Amelia', role: 'Head of Operations', avatar: 'https://i.pravatar.cc/300?img=47' },
  { name: 'Bagas Wirawan', role: 'Customer Relations', avatar: 'https://i.pravatar.cc/300?img=15' },
  { name: 'Putri Ayudia', role: 'Property Curator', avatar: 'https://i.pravatar.cc/300?img=44' },
]

function About() {
  return (
    <PageShell>
      <PageBanner eyebrow="Kenali Kami Lebih Dekat" title="About Us" breadcrumb="About Us" />

      <section className="section section-cream about-intro">
        <div className="container about-intro-grid">
          <div className="about-intro-media">
            <img src={IMAGES.whyUsLiving} alt="Ruang tamu apartemen HOUSE" />
            <div className="about-intro-badge">
              <p>
                15<span>th+</span>
              </p>
              <span>Pengalaman Terbaik</span>
            </div>
          </div>

          <div className="about-intro-content">
            <p className="eyebrow">Tentang HOUSE</p>
            <h2>Membantu Anda Menemukan Rumah Yang Tepat</h2>
            <p className="about-intro-text">
              HOUSE lahir dari keinginan sederhana: membuat proses mencari apartemen
              sewa menjadi mudah, transparan, dan bebas dari kekhawatiran. Sejak 2011,
              kami telah membantu ribuan penyewa menemukan hunian yang benar-benar
              sesuai dengan gaya hidup dan anggaran mereka di seluruh Indonesia.
            </p>
            <p className="about-intro-text">
              Setiap apartemen dalam daftar kami melalui proses kurasi ketat —
              mulai dari kualitas bangunan, legalitas, hingga ulasan penghuni
              sebelumnya — sehingga Anda bisa menyewa dengan tenang.
            </p>
            <Link to="/apartments" className="btn btn-primary">
              Lihat Apartemen <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Stats />

      <section className="section section-cream about-values">
        <div className="container">
          <div className="about-values-heading">
            <p className="eyebrow">Nilai Yang Kami Pegang</p>
            <h2>Kenapa Harus Percaya Pada Kami</h2>
          </div>

          <div className="about-values-grid">
            {VALUES.map((value) => (
              <div className="about-value-card" key={value.title}>
                <span className="about-value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark about-team">
        <div className="container">
          <div className="about-team-heading">
            <p className="eyebrow">Orang - Orang Di Balik HOUSE</p>
            <h2>Tim Kami</h2>
          </div>

          <div className="about-team-grid">
            {TEAM.map((member) => (
              <div className="about-team-card" key={member.name}>
                <img src={member.avatar} alt={member.name} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </PageShell>
  )
}

export default About
