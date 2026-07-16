import { Link } from 'react-router-dom'
import { FaArrowRight, FaBullseye, FaHandshake, FaHeart, FaShieldAlt } from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import CTA from '../../components/CTA/CTA.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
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
          <Reveal className="about-intro-media" direction="right">
            <img src={IMAGES.whyUsLiving} alt="Ruang tamu apartemen HOUSE" />
            <div className="about-intro-badge">
              <p>
                15<span>th+</span>
              </p>
              <span>Pengalaman Terbaik</span>
            </div>
          </Reveal>

          <Reveal className="about-intro-content" direction="left" delay={0.1}>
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
          </Reveal>
        </div>
      </section>

      <Stats />

      <section className="section section-cream about-values">
        <div className="container">
          <Reveal as="div" className="about-values-heading">
            <p className="eyebrow">Nilai Yang Kami Pegang</p>
            <h2>Kenapa Harus Percaya Pada Kami</h2>
          </Reveal>

          <div className="about-values-grid">
            {VALUES.map((value, index) => (
              <Reveal
                as="div"
                className="about-value-card"
                key={value.title}
                delay={index * 0.1}
              >
                <span className="about-value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark about-team">
        <div className="container">
          <Reveal as="div" className="about-team-heading">
            <p className="eyebrow">Orang - Orang Di Balik HOUSE</p>
            <h2>Tim Kami</h2>
          </Reveal>

          <div className="about-team-grid">
            {TEAM.map((member, index) => (
              <Reveal
                as="div"
                className="about-team-card"
                key={member.name}
                delay={index * 0.1}
              >
                <img src={member.avatar} alt={member.name} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </PageShell>
  )
}

export default About
