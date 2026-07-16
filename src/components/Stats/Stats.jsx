import AnimatedCounter from '../AnimatedCounter/AnimatedCounter.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './Stats.css'

const STATS = [
  { to: 386, format: (n) => `${n}`, suffix: '+', label: 'Apartemen Terbaik' },
  { to: 56, format: (n) => `${n}`, suffix: '+', label: 'Partner Kami' },
  { to: 78, format: (n) => `${n}K`, suffix: '+', label: 'Customer Suka' },
  { to: 15, format: (n) => `${n} th`, suffix: '+', label: 'Pengalaman Terbaik' },
]

function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {STATS.map((stat, index) => (
          <Reveal
            as="div"
            className="stat-item"
            key={stat.label}
            delay={index * 0.1}
            direction="up"
          >
            <p className="stat-value">
              <AnimatedCounter to={stat.to} formatter={stat.format} />
              <span>{stat.suffix}</span>
            </p>
            <p className="stat-label">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Stats
