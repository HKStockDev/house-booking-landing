import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop/ScrollToTop.jsx'
import Home from './pages/Home/Home.jsx'
import About from './pages/About/About.jsx'
import Apartments from './pages/Apartments/Apartments.jsx'
import ApartmentDetail from './pages/Apartments/ApartmentDetail.jsx'
import BlogList from './pages/Blog/BlogList.jsx'
import BlogPost from './pages/Blog/BlogPost.jsx'
import Contact from './pages/Contact/Contact.jsx'
import LegalPage from './pages/Legal/LegalPage.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/apartments" element={<Apartments />} />
        <Route path="/apartments/:slug" element={<ApartmentDetail />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<LegalPage slug="terms" />} />
        <Route path="/disclaimer" element={<LegalPage slug="disclaimer" />} />
        <Route path="/gdpr" element={<LegalPage slug="gdpr" />} />
        <Route path="/usage-rules" element={<LegalPage slug="usage-rules" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
