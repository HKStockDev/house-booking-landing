import './Stats.css'

const STATS = [
  { value: '386', suffix: '+', label: 'Apartemen Terbaik' },
  { value: '56', suffix: '+', label: 'Partner Kami' },
  { value: '78K', suffix: '+', label: 'Customer Suka' },
  { value: '15 th', suffix: '+', label: 'Pengalaman Terbaik' },
]

function Stats() {
  return (
    <section className="stats">
      <div className="container stats-grid">
        {STATS.map((stat) => (
          <div className="stat-item" key={stat.label}>
            <p className="stat-value">
              {stat.value}
              <span>{stat.suffix}</span>
            </p>
            <p className="stat-label">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
