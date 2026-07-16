import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import { motion } from 'framer-motion'
import PageShell from '../../components/PageShell/PageShell.jsx'
import './NotFound.css'

function NotFound() {
  return (
    <PageShell>
      <section className="not-found">
        <motion.div
          className="container not-found-inner"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="not-found-code"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            404
          </motion.p>
          <h1>Halaman Tidak Ditemukan</h1>
          <p className="not-found-text">
            Sepertinya halaman yang Anda cari tidak ada atau sudah dipindahkan.
            Mari kembali dan temukan apartemen impian Anda.
          </p>
          <Link to="/" className="btn btn-primary">
            <FaArrowLeft /> Kembali Ke Beranda
          </Link>
        </motion.div>
      </section>
    </PageShell>
  )
}

export default NotFound
