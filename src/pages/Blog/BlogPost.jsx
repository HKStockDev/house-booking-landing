import { Link, Navigate, useParams } from 'react-router-dom'
import { FaArrowRight, FaCalendarAlt, FaUser, FaArrowLeft } from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { BLOG_POSTS, getBlogPostBySlug } from '../../data/blogPosts.js'
import './Blog.css'

function BlogPost() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const related = BLOG_POSTS.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <PageShell>
      <PageBanner eyebrow={post.tags.join(' / ')} title={post.title} breadcrumb={post.title} />

      <section className="section section-cream blog-post">
        <div className="container blog-post-grid">
          <Reveal as="article" className="blog-post-main" direction="right">
            <div className="blog-post-image">
              <img src={post.image} alt={post.title} />
            </div>

            <div className="blog-post-meta">
              <span>
                <FaUser /> {post.author}
              </span>
              <span>
                <FaCalendarAlt /> {post.date}
              </span>
            </div>

            <div className="blog-post-body">
              {post.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="blog-post-tags">
              {post.tags.map((tag) => (
                <span className="blog-list-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <Link to="/blog" className="link-arrow blog-post-back">
              <FaArrowLeft /> Kembali Ke Semua Artikel
            </Link>
          </Reveal>

          <Reveal as="aside" className="blog-post-sidebar" direction="left" delay={0.1}>
            <h4>Artikel Lainnya</h4>
            <ul className="blog-post-related-list">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link to={`/blog/${item.slug}`} className="blog-post-related-item">
                    <img src={item.image} alt={item.title} />
                    <div>
                      <p>{item.title}</p>
                      <span>{item.date}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="blog-post-sidebar-cta">
              <p>Sedang mencari apartemen baru?</p>
              <Link to="/apartments" className="btn btn-primary btn-sm">
                Lihat Apartemen <FaArrowRight />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}

export default BlogPost
