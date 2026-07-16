import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import './NotFound.css'

function NotFound() {
  return (
    <PageShell>
      <section className="not-found">
        <div className="container not-found-inner">
          <p className="not-found-code">404</p>
          <h1>Halaman Tidak Ditemukan</h1>
          <p className="not-found-text">
            Sepertinya halaman yang Anda cari tidak ada atau sudah dipindahkan.
            Mari kembali dan temukan apartemen impian Anda.
          </p>
          <Link to="/" className="btn btn-primary">
            <FaArrowLeft /> Kembali Ke Beranda
          </Link>
        </div>
      </section>
    </PageShell>
  )
}

export default NotFound
