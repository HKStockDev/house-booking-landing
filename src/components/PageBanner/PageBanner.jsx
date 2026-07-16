import { Link } from 'react-router-dom'
import { FaChevronRight } from 'react-icons/fa'
import { motion } from 'framer-motion'
import './PageBanner.css'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

function PageBanner({ eyebrow, title, breadcrumb }) {
  return (
    <section className="page-banner">
      <div className="dot-grid page-banner-dots" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>
      <motion.div
        className="container"
        initial="hidden"
        animate="visible"
        variants={container}
      >
        {eyebrow && (
          <motion.p className="eyebrow" variants={item}>
            {eyebrow}
          </motion.p>
        )}
        <motion.h1 className="page-banner-title" variants={item}>
          {title}
        </motion.h1>
        {breadcrumb && (
          <motion.div className="page-banner-breadcrumb" variants={item}>
            <Link to="/">Home</Link>
            <FaChevronRight />
            <span>{breadcrumb}</span>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

export default PageBanner
