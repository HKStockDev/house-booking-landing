import { Link } from 'react-router-dom'
import { FaChevronRight } from 'react-icons/fa'
import './PageBanner.css'

function PageBanner({ eyebrow, title, breadcrumb }) {
  return (
    <section className="page-banner">
      <div className="dot-grid page-banner-dots" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-banner-title">{title}</h1>
        {breadcrumb && (
          <div className="page-banner-breadcrumb">
            <Link to="/">Home</Link>
            <FaChevronRight />
            <span>{breadcrumb}</span>
          </div>
        )}
      </div>
    </section>
  )
}

export default PageBanner
