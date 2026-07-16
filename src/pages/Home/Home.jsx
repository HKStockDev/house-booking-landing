import Hero from '../../components/Hero/Hero.jsx'
import Stats from '../../components/Stats/Stats.jsx'
import About from '../../components/About/About.jsx'
import Services from '../../components/Services/Services.jsx'
import WhyUs from '../../components/WhyUs/WhyUs.jsx'
import Gallery from '../../components/Gallery/Gallery.jsx'
import Testimonials from '../../components/Testimonials/Testimonials.jsx'
import CTA from '../../components/CTA/CTA.jsx'
import BlogPreview from '../../components/BlogPreview/BlogPreview.jsx'
import Footer from '../../components/Footer/Footer.jsx'

function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <CTA />
      <BlogPreview />
      <Footer />
    </>
  )
}

export default Home
