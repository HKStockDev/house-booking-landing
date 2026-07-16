import { motion } from 'framer-motion'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'

function PageShell({ children }) {
  return (
    <>
      <Header solid />
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  )
}

export default PageShell
