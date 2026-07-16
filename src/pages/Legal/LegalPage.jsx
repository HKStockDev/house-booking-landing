import { Navigate } from 'react-router-dom'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { LEGAL_PAGES } from '../../data/legalContent.js'
import './LegalPage.css'

function LegalPage({ slug }) {
  const page = LEGAL_PAGES[slug]

  if (!page) {
    return <Navigate to="/" replace />
  }

  return (
    <PageShell>
      <PageBanner eyebrow={page.eyebrow} title={page.title} breadcrumb={page.title} />

      <section className="section section-cream legal-page">
        <div className="container legal-page-inner">
          <p className="legal-page-updated">{page.updated}</p>
          {page.sections.map((section, index) => (
            <Reveal
              as="div"
              className="legal-page-section"
              key={section.heading}
              delay={Math.min(index * 0.06, 0.3)}
            >
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  )
}

export default LegalPage
