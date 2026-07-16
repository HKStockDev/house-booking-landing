import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'

function PageShell({ children }) {
  return (
    <>
      <Header solid />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default PageShell
